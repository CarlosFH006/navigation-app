import { View, Text } from 'react-native'
import React from 'react'
import Drawer from 'expo-router/drawer'
import { Ionicons } from '@expo/vector-icons'
import CustomDrawer from '@/components/shared/CustomDrawer'

const DrawerLayout = () => {
  return (
    <Drawer screenOptions={{
        overlayColor: 'rgba(0,0,0,0.4)',
        drawerActiveTintColor: 'indigo',
        headerShadowVisible: false,
        sceneStyle: {backgroundColor: 'white'},
    }}
    drawerContent={CustomDrawer}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          drawerLabel: 'Tabs + Stack',
          title: 'Tabs + Stack',
          drawerIcon:  ({ color,size }) => (<Ionicons color={color} size={size} name='albums-outline'/>)
        }}
      />
      <Drawer.Screen
        name="user/index"
        options={{
          drawerLabel: 'User',
          title: 'User',
          drawerIcon:  ({ color,size }) => (<Ionicons color={color} size={size} name='person-add-outline'/>)
        }}
      />
      <Drawer.Screen
        name="schedule/index"
        options={{
          drawerLabel: 'Schedule',
          title: 'Schedule',
          drawerIcon:  ({ color,size }) => (<Ionicons color={color} size={size} name='alarm-outline'/>)
        }}
      />
    </Drawer>
  )
}

export default DrawerLayout