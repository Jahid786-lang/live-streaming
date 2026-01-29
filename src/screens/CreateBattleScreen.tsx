import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { apiClient as api } from "@/api/client";

type User = {
  _id: string;
  name: string;
  email: string;
};

export default function CreateBattleScreen() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<User[]>([]);
  const [selected, setSelected] = useState<User[]>([]);

  const searchUsers = async (text: string) => {
    setQuery(text);
    if (text.length < 2) return;
    try {
      const res = await api.get(`/users/search?q=${text}`);
      setResults(res.data.data);
    } catch (err) {
      console.log("err", err);
    }
  };

  const toggleSelect = (user: User) => {
    const exists = selected.find((u) => u._id === user._id);

    if (exists) {
      setSelected(selected.filter((u) => u._id !== user._id));
    } else {
      if (selected.length >= 2) return;
      setSelected([...selected, user]);
    }
  };

  const createBattle = async () => {
    const writerIds = selected.map((u) => u._id);
    await api.post("/battle/create", { writerIds });
    Alert.alert("Battle Created!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Live Battle</Text>

      <TextInput
        placeholder="Search user by email or name"
        value={query}
        onChangeText={searchUsers}
        style={styles.input}
      />

      {/* Selected Writers */}
      <View style={styles.selectedBox}>
        {selected.map((user) => (
          <View key={user._id} style={styles.chip}>
            <Text>{user.name}</Text>
          </View>
        ))}
      </View>

      {/* Search Results */}
      <FlatList
        data={results}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => {
          const isSelected = selected.some((u) => u._id === item._id);
          return (
            <TouchableOpacity
              style={[styles.userItem, isSelected && styles.userSelected]}
              onPress={() => toggleSelect(item)}
            >
              <Text style={styles.userName}>{item.name}</Text>
              <Text style={styles.userEmail}>{item.email}</Text>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity
        disabled={selected.length === 0}
        onPress={createBattle}
        style={[styles.createBtn, selected.length === 0 && { opacity: 0.5 }]}
      >
        <Text style={styles.createText}>Create Battle</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  selectedBox: { flexDirection: "row", marginBottom: 10 },
  chip: {
    backgroundColor: "#E6F4FF",
    padding: 8,
    borderRadius: 16,
    marginRight: 6,
  },
  userItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  userSelected: {
    backgroundColor: "#DFF6EA",
  },
  userName: { fontWeight: "600" },
  userEmail: { color: "#666" },
  createBtn: {
    backgroundColor: "#0B5CFF",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  createText: { color: "#fff", fontWeight: "700" },
});
