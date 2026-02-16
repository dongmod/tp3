/*import { useState,useEffect } from "react";
import {Text } from "react-native";
import Screen from "../components/Screen";
import Title from "../components/Title";
import AppInput from "../components/AppInput";
import AppButton from "../components/AppButton";
import AppText from "../components/AppText";
import { schema } from "../features/zodlogin";
import { login } from "../services/loginService";

import { router } from "expo-router";



export default function Form() {
  const [pass, setPass] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");


  const handleSubmit = async () => {
  const cleanEmail = email?.trim() || "";
  const cleanPass = pass?.trim() || "";

  const result = schema.safeParse({
  email: cleanEmail,
  pass: cleanPass,
 });
    if (!result.success) {
      const firstError =
        result.error?.errors?.[0]?.message || "Merci de vérifier vos informations.";
      setError(firstError);
      return;
    }
    setError("");

   const data = await login({ email: cleanEmail, pass: cleanPass });

        alert("Connexion réussie !");
        router.push("/index2");
     
 };






  return (
    <Screen>
      <Title>inscription</Title>
      <Text style={{ fontWeight: "bold" }}>Ce formullaire pour l'inscription des clients au programme de fidélité.
      </Text>


        <AppInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <AppInput
        placeholder="Mot de passe"
        value={pass}
        onChangeText={setPass}
      />


      {error ? <AppText style={{ color: "red" }}>{error}</AppText> : null}  

      <AppButton
        title="Envoyer"
        onPress={() =>  handleSubmit()}
      />
    </Screen>
  );
}
*/
import { useState } from "react";
import { Text } from "react-native";
import { router } from "expo-router";

import Screen from "../components/Screen";
import Title from "../components/Title";
import AppInput from "../components/AppInput";
import AppButton from "../components/AppButton";
import AppText from "../components/AppText";
import { supabase } from "../services/supabaseClient";
import { schema } from "../features/zodlogin";
import { login } from "../services/loginService";

export default function Form() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {

  const cleanEmail = email?.trim() || "";
  const cleanPass = pass?.trim() || "";

    // 1 Validation Zod
    const result = schema.safeParse({
      email: cleanEmail,
      pass: cleanPass,
      
    });

if (!result.success) {
  const firstError =
    result.error?.issues?.[0]?.message ||
    "Merci de vérifier vos informations.";

  setError(firstError);
  return;
}

    setError("");

    try {
      // 2️ Login Supabase
const data = await login({
  email: cleanEmail,
  pass: cleanPass,
});
       
        alert("Connexion réussie !");
        router.push("/index2");
      
     


   
    } catch (err) {
      setError("erreur connexion");
    }
  };

  return (
    <Screen>


      <Text style={{ fontSize: 20, fontWeight: "bold", textAlign: "center" }}>
        Connexion
      </Text>
      <AppButton
        title="Paramètres"
        onPress={() => router.push("/setting")}
      />
      <AppInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <AppInput
        placeholder="Mot de passe"
        value={pass}
        onChangeText={setPass}
        secureTextEntry
      />

      {error && <AppText style={{ color: "red" }}>{error}</AppText>}

      <AppButton title="Se connecter" onPress={handleSubmit} />
      <AppButton
        title="Créer un compte"
        onPress={() => router.push("/creatiocompte")}
      />
    </Screen>
  );
}
