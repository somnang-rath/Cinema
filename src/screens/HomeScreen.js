import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import MovieCard from '~/components/MovieCard';
import Header from '~/components/Header';
import { getMovies } from '~/utils/api';
export default function HomeScreen() {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    loadMovies();
  }, []);
  const loadMovies = async () => {
    try {
      const movieData = await getMovies();
      setMovies(movieData);
      console.log('Movies loaded successfully:', movieData);
    } catch (error) {
      console.error('Error loading movies:', error);
    }
  };
  return (
    <View className="my-14 flex-grow">
      <Header />
      <Text className="text-center text-2xl font-bold text-blue-500 ">Now Showing</Text>
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={true}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item }) => <MovieCard movie={item} />}
      />
    </View>
  );
}
