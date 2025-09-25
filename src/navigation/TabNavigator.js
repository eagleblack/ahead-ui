// navigation/TabNavigator.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Feather from "react-native-vector-icons/Feather";
import { useTheme } from "../context/ThemeContext";

// Screens
import HomeScreen from "../screens/HomeScreen";
import ExpertScreen from "../screens/ExpertScreen";
import JobScreen from "../screens/JobScreen";
import NotificationScreen from "../screens/NotificationScreen";
import ProfileScreen from "../screens/Profile";
import GroupScreen from "../screens/GroupScreen";


const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const { colors, isDark } = useTheme(); // assuming your context gives isDark

  const getIconName = (routeName) => {
    switch (routeName) {
      case "Home":
        return "home";
      case "Expert":
        return "user";
      case "Job":
        return "briefcase";
      case "Notification":
        return "bell";
      case "Group":
        return "users";
      default:
        return "circle";
    }
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color }) => {
          const iconName = getIconName(route.name);
          return <Feather name={iconName} size={22} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 0,
          padding: 10,
          backgroundColor: isDark ? "#000000" : "#ffffff", // 👈 black or white
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "600",
          color: colors.text,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Expert" component={ExpertScreen} />
      <Tab.Screen name="Job" component={JobScreen} />
      <Tab.Screen name="Notification" component={NotificationScreen} />
      <Tab.Screen name="Group" component={GroupScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
