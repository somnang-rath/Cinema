import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
export default function Header({ title, onMenuPress, onSearchPress }) {
  return (
    <View className="flex-row items-center justify-between bg-gray-900 p-4">
      <TouchableOpacity onPress={onMenuPress}>
        <Ionicons name="menu" size={28} color="white" />
      </TouchableOpacity>

      <Text className="text-xl font-bold text-white">{title}</Text>

      <TouchableOpacity onPress={onSearchPress}>
        <Ionicons name="search" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
}
