import { products } from '@/store/products.store';
import { Link } from 'expo-router';
import { FlatList, Image, Text, View } from 'react-native';

const placeholder = require('@/assets/images/cuboMario.jpeg');

const ProductsScreen = () => {
  return (
    <View className="flex-1 px-4">
      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingVertical: 12 }}
        ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">No hay productos.</Text>}
        renderItem={({ item }) => {
          const thumbSource = item.image ? { uri: item.image } : placeholder;

          return (
            <View className="flex-row items-center gap-3 py-3 border-b border-gray-200">
              <Image
                source={thumbSource}
                className="w-16 h-16 rounded-xl bg-gray-100"
                resizeMode="cover"
              />

              <View className="flex-1">
                <Text className="text-xl font-work-black" numberOfLines={1}>
                  {item.title}
                </Text>
                <Text className="text-gray-700" numberOfLines={2}>
                  {item.description}
                </Text>

                <View className="flex-row justify-between items-center mt-1">
                  <Text className="font-work-black">{item.price}€</Text>

                  <Link href={`/products/${item.id}`} asChild>
                    <Text className="text-primary underline">Ver detalles</Text>
                  </Link>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
};
export default ProductsScreen;