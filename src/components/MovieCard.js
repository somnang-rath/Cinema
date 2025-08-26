import { TouchableOpacity, Text, View, Image } from 'react-native';
// import { Image } from 'expo-image';
export default function MovieCard({ movie }) {
  return (
    <TouchableOpacity
      className="mx-4 mb-4 rounded-xl bg-gray-300 shadow-lg"
      onPress={() => console.log(`${movie.title} pressed ${movie.poster}`)}
      activeOpacity={0.8}>
      <View className="overflow-hidden rounded-xl bg-white">
        <Image
          source={{ uri: movie.poster }}
          className="h-48 w-full rounded-t-xl"
          resizeMode="cover"
        />
        <View className="p-4">
          <Text className=" text-2xl font-bold">{movie.title}</Text>
          <Text className=" text-xl font-bold">{movie.year}</Text>
          <Text className="text-gray-600">{movie.duration}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
