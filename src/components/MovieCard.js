import { TouchableOpacity, Text, View, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
// import { Image } from 'expo-image';
export default function MovieCard({ movie }) {
  return (
    <TouchableOpacity
      className="mx-4 mb-4 rounded-xl bg-gray-300 shadow-lg"
      onPress={() => console.log(`${movie.title} pressed ${movie.poster}`)}
      activeOpacity={0.8}>
      <View className="overflow-hidden rounded-xl bg-white">
        <View className="relative">
          <Image
            source={{ uri: movie.poster }}
            className="h-48 w-full rounded-t-xl"
            resizeMode="cover"
          />
          <Ionicons
            name="play"
            size={24}
            color="white"
            className="absolute right-3 top-3 h-10 w-10 rounded-full bg-red-700/70 p-2 text-center"
          />
          <View className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
            <View className="flex-row items-center">
              <Text className="text-xl text-yellow-400">⭐</Text>
              <Text className="ml-1 text-xl font-semibold text-yellow-400">{movie.rating}</Text>
            </View>
          </View>
        </View>
        <View className="mask-x-from-50% mask-x-to-90% h-[1px] w-full bg-amber-50 shadow-2xl" />
        <View className="flex-row items-center justify-between px-4 py-2">
          <View>
            <Text className=" text-2xl font-bold">{movie.title}</Text>
            <Text className=" text-xl font-bold">{movie.year}</Text>
          </View>
          <Text className="text-gray-600">{movie.duration}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
