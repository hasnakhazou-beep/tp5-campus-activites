import CarteActivite from '@/components/CarteActivite';
import { activites } from '@/data/activites';
import { useLocalSearchParams } from 'expo-router';
import { FlatList, View } from 'react-native';

export default function Activites() {
    const { categorie, disponibles } = useLocalSearchParams();
    const activitesFiltrees = activites.filter((activite) => {
  const categorieValide =
    !categorie ||
    activite.categorie.toLowerCase() === String(categorie).toLowerCase();

  const disponible =
    activite.capacite - activite.inscrits > 0;

  const disponibleValide =
    disponibles !== '1' || disponible;

  return categorieValide && disponibleValide;
});
  return (
    <View style={{ flex: 1, padding: 16 }}>
       
      <FlatList
        data={activitesFiltrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite activite={item} />
        )}
      />
    </View>
  );
}