
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  SafeAreaView,
  Pressable,
} from "react-native";
import Formulario from "./src/components/Formulario";

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>App de Citas Médicas</Text>
      <Text style={styles.subtitulo}>Veterinaria</Text>

      <Pressable
        style={styles.btnNuevaCita}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.btnTextNuevaCita}>Nueva Cita</Text>
      </Pressable>

      <Formulario
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6D28D9",
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  titulo: {
    textAlign: "center",
    fontSize: 28,
    color: "#FFF",
    fontWeight: "600",
  },
  subtitulo: {
    textAlign: "center",
    fontSize: 24,
    color: "#FFF",
    fontWeight: "900",
    marginBottom: 20,
  },
  btnNuevaCita: {
    backgroundColor: "#3B82F6",
    padding: 15,
    borderRadius: 10,
  },
  btnTextNuevaCita: {
    textAlign: "center",
    color: "#FFF",
    fontSize: 16,
    fontWeight: "900",
    textTransform: "uppercase",
  },
});