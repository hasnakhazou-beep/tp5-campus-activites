
import { Activite } from '@/data/activites';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

type CarteActiviteProps = {
  activite: Activite;
};

export default function CarteActivite({ activite }: CarteActiviteProps) {
  const placesRestantes = Math.max(
    0,
    activite.capacite - activite.inscrits
  );

  const statut = placesRestantes === 0 ? 'Complet' : 'Ouvert';
  const router = useRouter();

  return (
    <Pressable
      style={styles.carte}
      onPress={() =>
        router.push({
          pathname: '/activites/[id]',
          params: { id: activite.id },
        })
      }
    >
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.info}>Catégorie : {activite.categorie}</Text>
      <Text style={styles.info}>Places restantes : {placesRestantes}</Text>
      <Text style={styles.statut}>Statut : {statut}</Text>
      <Text style={styles.details}>Voir les détails →</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  titre: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#003796',
  },
  info: {
    fontSize: 15,
    marginBottom: 7,
  },
  statut: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 5,
  },
  details: {
    color: '#003796',
    fontWeight: 'bold',
    marginTop: 12,
  },
});





