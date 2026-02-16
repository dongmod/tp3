import {
  View,
  TextInput,
  Text,
  ActivityIndicator,Pressable
} from "react-native";

import { useRouter, Stack } from "expo-router";
import Screen from "../../components/Screen";
import AppText from "../../components/AppText";
import AppButton from "../../components/AppButton";
import { Alert, Platform } from "react-native";

const confirmDelete = (id) => {
  if (Platform.OS === "web") {
    const ok = window.confirm("Voulez-vous supprimer cet item ?");
    if (ok) deleteItem(id);
  } else {
    Alert.alert(
      "Supprimer",
      "Voulez-vous supprimer cet item ?",
      [
        { text: "Annuler" },
        { text: "OK", onPress: () => deleteItem(id) }
      ]
    );
  }
};

import { useState, useEffect } from "react";
import { supabase } from "../../services/supabaseClient";

export default function ItemsList() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [items, setItems] = useState([]);

  // Charger au montage
  useEffect(() => {
    loadCafes();
  }, []);

  //  Recharger quand on tape
  useEffect(() => {
    loadCafes(search);
  }, [search]);

  async function loadCafes(filter = "") {
    setLoading(true);

    let query = supabase.from("items").select("*");

    if (filter) {
      query = query.or(
        `name.ilike.%${filter}%,origin.ilike.%${filter}%`
      );
    }

    const { data, error } = await query;

    if (error) {
      console.log("Erreur Supabase:", error.message);
      setItems([]);
    } else {
      setItems(data || []);
    }

    setLoading(false);
  }

  
  //  Fonction suppression
  async function deleteItem(id) {
    Alert.alert(
      "Confirmation",
      "Voulez-vous vraiment supprimer ce café ?",
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: async () => {
            const { error } = await supabase
              .from("items")
              .delete()
              .eq("id", id);

            if (error) {
              console.log("Erreur suppression:", error.message);
              Alert.alert("Erreur", "Impossible de supprimer.");
            } else {
              //  Mise à jour locale immédiate
              setItems((prev) => prev.filter((item) => item.id !== id));
            }
          },
        },
      ]
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: "Nos Cafés" }} />

      <Screen>
        <Text style={{ fontWeight: "bold", marginBottom: 10 }}>
          Ici vous pouvez voir la liste des cafés, rechercher par nom ou pays d'origine. En cliquant sur un café, vous accédez à sa fiche détaillée. Vous pouvez aussi supprimer un café de la liste. La liste se met à jour automatiquement après chaque action. tout est synchronisé avec la base de données Supabase en temps réel.
        </Text>

        <TextInput
          placeholder="Filtrer par nom ou pays d'origine"
          value={search}
          onChangeText={setSearch}
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 8,
            padding: 12,
            marginBottom: 12,
          }}
        />

        {loading ? (
          <ActivityIndicator size="large" />
        ) : items.length === 0 ? (
          <Text>Aucun café trouvé.</Text>
        ) : (
          <View>
            {items.map((item) => (
              <View
                key={item.id}
                style={{
                  padding: 12,
                  backgroundColor: "#f2f2f2",
                  borderRadius: 8,
                  marginBottom: 10,
                }}
              >
                <Pressable
                  onPress={() => router.push(`/items/${item.id}`)}
                >
                  <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                    {item.name}
                  </Text>
                  <Text style={{ color: "#555" }}>
                    {item.origin}
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => deleteItem(item.id)}
                  style={{
                    marginTop: 8,
                    backgroundColor: "#ff4d4d",
                    padding: 8,
                    borderRadius: 6,
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: "white", fontWeight: "bold" }}>
                    Supprimer
                  </Text>
                </Pressable>
              </View>
            ))}
          </View>
        )}

        <AppButton
          title="Autres"
          onPress={() => router.push("../autres")}
        />
      </Screen>
    </>
  );
}
