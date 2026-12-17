import { activites } from '@/data/activites';
import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
export default function Accueil() {
  const totalActivites = activites.length;

  const totalCompletes = activites.filter(
    (activite) => activite.capacite - activite.inscrits === 0
  ).length;

  const totalPlaces = activites.reduce(
    (total, activite) => total + (activite.capacite - activite.inscrits),
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>CampusActivités</Text>

      <Text>Nombre d'activités : {totalActivites}</Text>
      <Text>Activités complètes : {totalCompletes}</Text>
      <Text>Places restantes : {totalPlaces}</Text>
<Link href="/activites">Toutes les activités</Link>

<Link href="/activites?disponibles=1">
  Ateliers disponibles
</Link>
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