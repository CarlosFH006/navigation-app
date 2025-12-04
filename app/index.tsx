import { SafeAreaView } from 'react-native-safe-area-context';
import "./global.css";
import { Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Link, Redirect } from 'expo-router';
const App = () => {

  return <Redirect href="/home"/>

  /* return (
    <SafeAreaView className="mt-10 ml-10">
      <Text 
      style={{fontFamily: 'WorkSans-Black'}}
      className="text-4xl text-secondary">
        Forma 1
      </Text>
      <Text 
      className="font-work-medium text-3xl text-secondary-100">
        Forma 2
      </Text>
      <Text className="font-work-light text-2xl text-secondary-200">
        Forma 3
      </Text>

      <Link href='/products'>
        Productos
      </Link>

      <StatusBar style="dark"/>
    </SafeAreaView>    
  ) */
};
export default App;