import CustomButton from '@/components/shared/CustomButton';
import { Link, router, useNavigation } from 'expo-router';
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { DrawerActions } from '@react-navigation/native';

const HomeScreen = () => {
  //   const menuItems = [
  //   { id: 1, label: 'Productos', path: '/products' },
  //   { id: 2, label: 'Perfil', path: '/profile' },
  //   { id: 3, label: 'Ajustes', path: '/settings' },
  // ];

  const navigation = useNavigation()

  const onToogleDrawer = () => {
    navigation.dispatch(DrawerActions.toggleDrawer)
  }



  return (
    <SafeAreaView>
      <View className="px-10">
        <Text className="text-5xl text-primary">Home</Text>

        <CustomButton onPress={() => router.push('/products')} color='primary'>Productos</CustomButton>
        <Link href="/profile" asChild>
          <CustomButton color='secondary'>Perfil</CustomButton>
        </Link>
        <Link href="/settings" asChild>
          <CustomButton color='tertiary'>Ajustes</CustomButton>
        </Link>
        <Link href="/settings" asChild>
          <CustomButton variant='text-only' color='primary'>Ajustes variante</CustomButton>
        </Link>
        <CustomButton onPress={onToogleDrawer}>Open Menu</CustomButton>
        
          {/* {menuItems.map((item) => (
            <View key={item.id}className="flex-row items-center mb-3">                            
              <Link href={item.path} class ="font-work-black text-2xl">
                <Text className="font-work-black text-2xl font-bold text-blue-600 mr-2 underline">
                  {item.id}.{item.label}
                </Text>
              </Link>
            </View>
          )
        )} */}              
      </View>
    </SafeAreaView>    
  )
}
export default HomeScreen;