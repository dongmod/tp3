import { useRouter,Stack } from "expo-router";
import Screen from "../components/Screen";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";
import { View, Text } from "react-native";
import { ImageBackground } from "react-native";
import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";
import { ActivityIndicator } from "react-native";
export default function Home() {
  const router = useRouter();

/*  Supabase pour récupérer des données
  const [items, setItems] = useState([]);

const [loading, setLoading] = useState(true);
const images = {
  "espresso.jpg": require("../assets/images/espresso.jpg"),
  "latte.jpg": require("../assets/images/latte.jpg"),
  "cap.jpg": require("../assets/images/cap.jpg"),
};



  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    const { data, error } = await supabase
      .from("items")
      .select("*");

    if (error) {
      console.log("Erreur:", error);
    } else {
      setItems(data);
    }
  }
//fin
// 


 {loading ? (
          <ActivityIndicator size="large" />
        ) : (
          <View style={{ marginBottom: 20 }}>
            {items.map((item) => (
              <Text key={item.id} style={{ marginBottom: 6 }}>
                {item.name}
              </Text>
            ))}
          </View>
        )}

*/


  return (
  <>

                  {/* mettre des crochets pour pouvoir ajouter un commentaires */}
                  <Stack.Screen options={{ title: "Café Live "}}/>

    <Screen>
       
  <AppText> La nouveaute ici est la base de données d'ou nous récupérons les cafés. et pouvons les supprimer</AppText>
                  


                  <AppText>Ici nous avons trois boutons de navigation vers les différentes fonctionnalités de l'application. </AppText>
                  <AppText>1. Voir la liste des cafés disponibles.</AppText>
                  <AppText>2. Accéder au formulaire se creer un compte.</AppText>
                  <AppText> 3. Soumettre des suggestions ou des commentaires via le formulaire de suggestions.  </AppText>
                  <AppButton
                    title="Voir les cafés"
                    onPress={() => router.push("/items")}
                  />

                  <AppButton
                    title="suggestions"
                    onPress={() => router.push("/suggest")}
                  />
                </Screen>
          
  </>
);
}

