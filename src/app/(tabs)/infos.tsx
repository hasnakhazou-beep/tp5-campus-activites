import { StyleSheet, Text, View } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Informations</Text>

      <Text>FSA - Faculté des Sciences</Text>
      <Text>Module : IAIL S5</Text>
      <Text>Les données sont stockées localement.</Text>
      <Text>Aucune API REST ni base de données utilisée.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  titre: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});