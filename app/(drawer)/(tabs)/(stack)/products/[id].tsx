import { products } from '@/store/products.store';
import { Redirect, useLocalSearchParams, Link, useNavigation } from 'expo-router';
import { useEffect } from 'react';
import { View, Text, Image, ScrollView } from 'react-native';

const placeholder = require('@/assets/images/cuboMario.jpeg');

const ProductoScreen = () => {
  const { id } = useLocalSearchParams();
  const navigation = useNavigation();
  

  // Normalizamos la comparación (por si en el store el id es number)
  const product = products.find((p) => String(p.id) === String(id));

  useEffect(() => {
    if (product) {
      // Cambiamos el título del header dinámicamente
      navigation.setOptions({ title: product.title });
    }
  }, [product, navigation]);

  if (!product) {
    return <Redirect href='/products' />;
  }

  const uriImagen = product.image ? { uri: product.image } : placeholder;

  return (
    <ScrollView className="flex-1">
      {/* Hero Image */}
      <Image
        source={uriImagen}
        className="w-full h-56 bg-gray-100"
        resizeMode="cover"
      />

      <View className="px-5 py-4">
        {/* Título + Precio badge */}
        <View className="flex-row items-start justify-between">
          <Text className="font-work-black text-2xl flex-1 pr-3">{product.title}</Text>
          <View className="px-3 py-1 rounded-full bg-gray-900">
            <Text className="text-white font-work-black">{product.price}€</Text>
          </View>
        </View>

        {/* Descripción */}
        <Text className="mt-3 text-gray-800 leading-6">
          {product.description}
        </Text>
      </View>
    </ScrollView>
  );
};

export default ProductoScreen;
