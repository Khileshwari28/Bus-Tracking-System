package com.project.controllers;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeSet;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClient;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@RestController
@RequestMapping("/api/buses")
public class BusController {

    // every live network on reclaim.city (mapsv2 is Chennai)
    private static final List<String> NETWORKS = List.of("delhi", "mumbai", "bengaluru",
            "mapsv2", "tgsrtc", "apsrtc", "osrtc", "tricity", "gurugram");

    public record Bus(String number, double lat, double lng, long time) {}

    private final RestClient client = createClient();
    private final Map<String, List<Bus>> byNetwork = new ConcurrentHashMap<>();

    private static RestClient createClient() {
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(5_000);
        factory.setReadTimeout(15_000);
        return RestClient.builder().requestFactory(factory).build();
    }
    private final ObjectMapper mapper = new ObjectMapper();
    private long lastFetch = 0;

    // every bus number seen so far, saved so it survives restarts
    private static final Path FILE = Path.of("bus-numbers.txt");
    private final Set<String> known = new TreeSet<>();

    public record BusNumber(String number, boolean active) {}

    public BusController() {
        try {
            if (Files.exists(FILE)) known.addAll(Files.readAllLines(FILE));
        } catch (IOException ex) {
            System.err.println("Could not read bus numbers: " + ex.getMessage());
        }
    }

    /** One network. If it fails, its old data is kept and the others still work. */
    private void fetch(String network) {
        try {
            String url = "https://maps.reclaim.city/" + network + "/rt/vehicle_positions.json";
            String body = client.get().uri(url).retrieve().body(String.class);
            List<Bus> list = new ArrayList<>();
            for (JsonNode e : mapper.readTree(body).path("entity")) {
                JsonNode v = e.path("vehicle");
                JsonNode p = v.path("position");
                if (p.isMissingNode()) continue;
                JsonNode info = v.path("vehicle");
                String number = info.path("label").asString(info.path("id").asString(""));
                list.add(new Bus(number,
                        p.path("latitude").asDouble(0),
                        p.path("longitude").asDouble(0),
                        v.path("timestamp").asLong(0)));
            }
            byNetwork.put(network, list);
        } catch (Exception ex) {
            System.err.println("Bus feed error (" + network + "): " + ex.getMessage());
        }
    }

    /** Fetches all networks in parallel, at most once every 20 s. */
    private synchronized List<Bus> load() {
        if (System.currentTimeMillis() - lastFetch > 20_000) {
            NETWORKS.parallelStream().forEach(this::fetch);
            lastFetch = System.currentTimeMillis();
            byNetwork.values().forEach(list -> list.forEach(b -> {
                if (!b.number().isBlank()) known.add(b.number());
            }));
            try {
                Files.write(FILE, known);
            } catch (IOException ex) {
                System.err.println("Could not save bus numbers: " + ex.getMessage());
            }
        }
        long cutoff = System.currentTimeMillis() / 1000 - 300; // last 5 minutes
        return byNetwork.values().stream().flatMap(List::stream)
                .filter(b -> b.time() >= cutoff).toList();
    }

    @GetMapping
    public List<Bus> all() {
        return load();
    }

    @GetMapping("/numbers")
    public synchronized List<BusNumber> numbers() {
        Set<String> active = load().stream().map(Bus::number).collect(Collectors.toSet());
        return known.stream().map(n -> new BusNumber(n, active.contains(n))).toList();
    }

    @GetMapping("/search")
    public List<Bus> search(@RequestParam String number) {
        String q = clean(number);
        if (q.isEmpty()) return List.of();
        return load().stream().filter(b -> clean(b.number()).contains(q)).toList();
    }

    @GetMapping("/nearby")
    public List<Bus> nearby(@RequestParam double lat, @RequestParam double lng,
                            @RequestParam(defaultValue = "1") double radius) {
        return load().stream()
                .filter(b -> km(lat, lng, b.lat(), b.lng()) <= radius)
                .sorted(Comparator.comparingDouble(b -> km(lat, lng, b.lat(), b.lng())))
                .toList();
    }

    private static String clean(String s) {
        return s.replaceAll("[\\s-]", "").toUpperCase();
    }

    private static double km(double lat1, double lng1, double lat2, double lng2) {
        double h = Math.pow(Math.sin(Math.toRadians(lat2 - lat1) / 2), 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.pow(Math.sin(Math.toRadians(lng2 - lng1) / 2), 2);
        return 12742 * Math.asin(Math.sqrt(h));
    }
}
