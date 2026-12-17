
import { activites } from '@/data/activites';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function DetailActivite() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const activite = activites.find(
    (item) => item.id === id
  );

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.titre}>Activité introuvable</Text>

        <Pressable onPress={() => router.replace('/activites')}>
          <Text style={styles.bouton}>Retour aux activités</Text>
        </Pressable>
      </View>
    );
  }

  const placesRestantes = Math.max(
    0,
    activite.capacite - activite.inscrits
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: activite.titre }} />

      <Text style={styles.titre}>{activite.titre}</Text>

      <Text>Catégorie : {activite.categorie}</Text>
      <Text>Lieu : {activite.lieu}</Text>
      <Text>Description : {activite.description}</Text>
      <Text>Capacité : {activite.capacite}</Text>
      <Text>Inscrits : {activite.inscrits}</Text>
      <Text>Places restantes : {placesRestantes}</Text>

      <Text style={styles.statut}>
        Statut : {placesRestantes === 0 ? 'Complet' : 'Ouvert'}
      </Text>

      <Pressable onPress={() =>
       router.canGoBack()
    ? router.back()
    : router.replace('/activites')
}>
        <Text style={styles.bouton}>Retour</Text>
      </Pressable>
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
  statut: {
    marginTop: 10,
    fontWeight: 'bold',
  },
  bouton: {
    color: '#003796',
    fontWeight: 'bold',
    marginTop: 20,
  },
});
