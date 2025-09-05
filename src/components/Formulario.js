import {
  Text,
  Modal,
  SafeAreaView,
  StyleSheet,
  View,
  TextInput,
  Pressable,
  ScrollView,
} from "react-native";
import React from "react";

export default function Formulario({ modalVisible, setModalVisible }) {
  return (
    <Modal animationType="fade" visible={modalVisible}>
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <Text style={styles.titulo}>
            Nueva <Text style={styles.tituloBold}>Cita</Text>
          </Text>

          <View style={styles.field}>
            <Text style={styles.label}>Nombre Paciente</Text>
            <TextInput style={styles.input} placeholder="Paciente" placeholderTextColor="#666" />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Nombre Propietario</Text>
            <TextInput style={styles.input} placeholder="Propietario" placeholderTextColor="#666" />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Correo</Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              keyboardType="email-address"
              placeholderTextColor="#666"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Celular</Text>
            <TextInput
              style={styles.input}
              placeholder="Celular"
              keyboardType="phone-pad"
              placeholderTextColor="#666"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Síntomas</Text>
            <TextInput
              style={[styles.input, styles.inputSintomas]}
              placeholder="Síntomas"
              placeholderTextColor="#666"
              multiline
              numberOfLines={4}
            />
          </View>

          <Pressable
            style={styles.btnCerrar}
            onPress={() => setModalVisible(false)}
          >
            <Text style={styles.btnCerrarTexto}>Cerrar</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6D28D9",
    padding: 20,
  },
  titulo: {
    textAlign: "center",
    fontSize: 30,
    color: "#FFF",
    fontWeight: "600",
  },
  tituloBold: {
    fontWeight: "900",
  },
  field: {
    marginTop: 20,
  },
  label: {
    color: "#FFF",
    marginBottom: 10,
    fontSize: 16,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
  },
  inputSintomas: {
    height: 100,
    textAlignVertical: "top",
  },
  btnCerrar: {
    marginTop: 30,
    backgroundColor: "#5827A4",
    padding: 15,
    borderRadius: 10,
  },
  btnCerrarTexto: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "900",
    textTransform: "uppercase",
    fontSize: 16,
  },
});