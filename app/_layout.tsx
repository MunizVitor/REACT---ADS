import { Ionicons } from "@expo/vector-icons";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { Drawer } from "expo-router/drawer";
import React from "react";
import { Image, Text, View } from "react-native";

export default function RootLayout() {
  function CustomDrawer(props: any) {
    return (
      <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
        <View style={{ flex: 1, justifyContent: "space-between" }}>
          <View>
            <View style={{ padding: 20 }}>
              <Text style={{ fontSize: 20, color: 'white', fontWeight: 'bold' }}>Meu App</Text>
            </View>
            <DrawerItemList {...props} />
          </View>

          <View style={{ padding: 20, borderTopWidth: 1, borderTopColor: "#ffffff44", alignItems: "center" }}>
            <Image
              source={{ uri: "https://i.pravatar.cc/170" }}
              style={{ width: 80, height: 80, borderRadius: 40, marginBottom: 10 }}
            />
            <Text style={{ fontSize: 18, fontWeight: "bold", color: 'white' }}>João Silva</Text>
            <Text style={{ color: "#ccc" }}>joao@email.com</Text>
          </View>
        </View>
      </DrawerContentScrollView>
    );
  }

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        drawerStyle: { backgroundColor: "#4b0082", width: 240 }, // Roxo Escuro
        drawerInactiveTintColor: "#fff",
        drawerActiveTintColor: "#ffd700", // Amarelo para o item ativo
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Home",
          drawerIcon: ({ size, color }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="calculadora"
        options={{
          title: "Calculadora",
          drawerIcon: ({ size, color }) => <Ionicons name="calculator" size={size} color={color} />,
        }}
      />
    </Drawer>
  );
}