import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { Text, Image } from "react-native";

import Screen from "../../components/Screen";
import Title from "../../components/Title";
import AppText from "../../components/AppText";
import AppButton from "../../components/AppButton";

import { useState, useEffect } from "react";
import { supabase } from "../../services/supabaseClient";

export default function ItemDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [item, setItem] = useState(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    loadItem();
  }, []);

  async function loadItem() {
    const { data, error } = await supabase
      .from("items")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.log("Erreur :", error);
      return;
    }

    setItem(data);
  }

  if (!item) {
    return (
      <Screen>
        <Title>Chargement...</Title>
      </Screen>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: item.name }} />

      <Screen>
        <Text style={{ fontWeight: "bold" }}>
          Ici vous pouvez voir les détails du café sélectionné, ajouter ou retirer des cafés à votre commande.
        </Text>

        <Image
          source={{ uri: item.image }}
          style={{
            width: 300,
            height: 300,
            marginRight: 12,
            borderRadius: 10,
          }}
        />

        <Title>{item.name}</Title>
        <AppText>Prix : {item.price}</AppText>
        <AppText>Origine : {item.origin}</AppText>
        <AppText>{item.description}</AppText>
        <AppText>Taille : {item.size}</AppText>
        <AppText>Caféine : {item.caffeine}</AppText>
        <AppText>Lait : {item.milk ? "Oui" : "Non"}</AppText>

        <AppText>Total : {count}</AppText>

        <AppButton title="Ajouter un café" onPress={() => setCount(count + 1)} />
        <AppButton title="Retirer un café" onPress={() => setCount(count - 1)} />
      </Screen>
    </>
  );
}