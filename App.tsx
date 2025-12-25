import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Switch,
  RefreshControl,
} from "react-native";

/* ---------------- TYPES ---------------- */
type Project = {
  id: string;
  title: string;
  tagline: string;
  members: number;
  tech: string[];
};

type Tab = "Feed" | "Explore" | "Profile";

/* ---------------- MOCK API ---------------- */
const fetchProjects = (): Promise<Project[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "1",
          title: "CollabHut",
          tagline: "Build startups with the right people",
          members: 6,
          tech: ["React Native", "Firebase"],
        },
        {
          id: "2",
          title: "Creator Network",
          tagline: "Short-form content for professionals",
          members: 4,
          tech: ["Mobile", "Node"],
        },
        {
          id: "3",
          title: "Smart IoT Office",
          tagline: "Real-time device monitoring",
          members: 5,
          tech: ["IoT", "Mobile"],
        },
      ]);
    }, 1500);
  });
};

/* ---------------- APP ---------------- */
export default function App() {
  const [tab, setTab] = useState<Tab>("Feed");
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [joined, setJoined] = useState<string[]>([]);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchProjects();
    setProjects(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const joinProject = (id: string) => {
    if (!joined.includes(id)) {
      setJoined([...joined, id]);
    }
  };

  const theme = dark ? darkStyles : lightStyles;

  /* ---------------- RENDER ---------------- */
  const renderSkeleton = () => (
    <View style={[theme.card, styles.skeleton]} />
  );

  const renderItem = ({ item }: { item: Project }) => {
    const isJoined = joined.includes(item.id);

    return (
      <View style={theme.card}>
        <Text style={theme.title}>{item.title}</Text>
        <Text style={theme.tagline}>{item.tagline}</Text>
        <Text style={theme.members}>👥 {item.members}</Text>

        <View style={styles.techRow}>
          {item.tech.map((t) => (
            <View key={t} style={theme.techPill}>
              <Text style={theme.techText}>{t}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[theme.button, isJoined && styles.joined]}
          onPress={() => joinProject(item.id)}
        >
          <Text style={styles.buttonText}>
            {isJoined ? "Joined" : "Join"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={theme.container}>
      <StatusBar barStyle={dark ? "light-content" : "dark-content"} />

      {/* HEADER */}
      <View style={theme.header}>
        <Text style={theme.logo}>CollabHut</Text>
        <View style={styles.row}>
          <Text style={theme.modeText}>Dark Mode</Text>
          <Switch value={dark} onValueChange={setDark} />
        </View>
      </View>

      {/* CONTENT */}
      {tab === "Feed" && (
        <FlatList
          data={loading ? Array(3).fill({}) : projects}
          keyExtractor={(_, i) => i.toString()}
          renderItem={loading ? renderSkeleton : renderItem}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}

      {tab === "Explore" && (
        <Center text="Explore creators & projects 🔍" theme={theme} />
      )}

      {tab === "Profile" && (
        <Center text="Your profile & collaborations 👤" theme={theme} />
      )}

      {/* BOTTOM TABS */}
      <View style={theme.tabBar}>
        {["Feed", "Explore", "Profile"].map((t) => (
          <TouchableOpacity key={t} onPress={() => setTab(t as Tab)}>
            <Text
              style={[
                theme.tabText,
                tab === t && styles.tabActive,
              ]}
            >
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

/* ---------------- COMPONENTS ---------------- */
const Center = ({ text, theme }: any) => (
  <View style={styles.center}>
    <Text style={theme.title}>{text}</Text>
  </View>
);

/* ---------------- STYLES ---------------- */
const base = {
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
};

const lightStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  header: {
    padding: 16,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },
  logo: { fontSize: 26, fontWeight: "800", color: "#4f46e5" },
  modeText: { color: "#111827", marginRight: 8 },
  card: { ...base.card, backgroundColor: "#ffffff" },
  title: { fontSize: 18, fontWeight: "700", color: "#111827" },
  tagline: { color: "#374151", marginVertical: 6 },
  members: { color: "#6b7280" },
  techPill: {
    backgroundColor: "#eef2ff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginRight: 6,
  },
  techText: { fontSize: 12, color: "#4338ca" },
  button: {
    marginTop: 12,
    backgroundColor: "#4f46e5",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 14,
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#ffffff",
  },
  tabText: { color: "#6b7280", fontWeight: "600" },
});

const darkStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617" },

  header: {
    padding: 16,
    backgroundColor: "#020617",
    borderBottomWidth: 1,
    borderColor: "#1e293b",
  },

  logo: {
    fontSize: 26,
    fontWeight: "800",
    color: "#818cf8",
  },

  modeText: { color: "#e5e7eb", marginRight: 8 },

  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1e293b",
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#e5e7eb",
  },

  tagline: {
    color: "#cbd5f5",
    marginVertical: 6,
  },

  members: { color: "#94a3b8" },

  techPill: {
    backgroundColor: "#1e293b",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginRight: 6,
  },

  techText: {
    fontSize: 12,
    color: "#a5b4fc",
  },

  button: {
    marginTop: 12,
    backgroundColor: "#6366f1",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 14,
    borderTopWidth: 1,
    borderColor: "#1e293b",
    backgroundColor: "#020617",
  },

  tabText: {
    color: "#94a3b8",
    fontWeight: "600",
  },
});


/* ---------------- EXTRA ---------------- */
const styles = StyleSheet.create({
  list: { padding: 16 },
  techRow: { flexDirection: "row", marginTop: 8 },
  buttonText: { color: "#fff", fontWeight: "700" },
  joined: { backgroundColor: "#16a34a" },
  row: { flexDirection: "row", alignItems: "center" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  tabActive: { color: "#4f46e5" },
  skeleton: { height: 140, opacity: 0.3 },
});

