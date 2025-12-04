import { router, Stack, useNavigation } from 'expo-router';
import { products } from '@/store/products.store';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';
const StackLayout = () => {
  const navigation = useNavigation()
  const onHeaderLeftCLick = (canGoBack: boolean|undefined) => {
    if (canGoBack){
      router.back()
      return;
    }

    navigation.dispatch(DrawerActions.toggleDrawer)
  }

  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false,
        contentStyle:{
          backgroundColor: 'white',
        },
        headerLeft: ({tintColor, canGoBack}) => (
            <Ionicons 
            name = { canGoBack ? 'arrow-back-outline' : 'grid-outline' }
            color={tintColor}
            className='mr-5' size={20} 
            onPress={() => onHeaderLeftCLick(canGoBack)}/>
        )
      }}
    >
      <Stack.Screen 
        name="home/index"
        options={{
          title: 'Home Screen'
        }}
      />
      <Stack.Screen 
        name="products/index"
        options={{
          title: 'Productos',
          animation: 'flip',
        }}
      />      
      <Stack.Screen 
        name="profile/index"
        options={{
          title: 'Perfil',
          animation: 'fade_from_bottom',
        }}
      />
      <Stack.Screen 
        name="settings/index"
        options={{
          title: 'Ajustes',
          animation: 'ios_from_right',
        }}
      />
    </Stack>    
  );
}
export default StackLayout;