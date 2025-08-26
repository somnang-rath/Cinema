// src/utils/api.js
// Mock API functions for demonstration
export const getMovies = async () => {
  // In a real app, this would be a fetch to your API
  return [
    {
      id: 1,
      title: 'Inception',
      year: 2010,
      rating: '8.8',
      genre: 'Sci-Fi, Action',
      duration: '2h 28m',
      director: 'Christopher Nolan',
      cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Ellen Page'],
      plot: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
      poster:
        'https://images.unsplash.com/photo-1489599102910-59206b8ca314?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 2,
      title: 'The Dark Knight',
      year: 2008,
      rating: '9.0',
      genre: 'Action, Crime, Drama',
      duration: '2h 32m',
      director: 'Christopher Nolan',
      cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
      plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
      poster:
        'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 3,
      title: 'Interstellar',
      year: 2014,
      rating: '8.6',
      genre: 'Adventure, Drama, Sci-Fi',
      duration: '2h 49m',
      director: 'Christopher Nolan',
      cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
      plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      poster:
        'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 4,
      title: 'The Shawshank Redemption',
      year: 1994,
      rating: '9.3',
      genre: 'Drama',
      duration: '2h 22m',
      director: 'Frank Darabont',
      cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
      plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      poster:
        'https://images.unsplash.com/photo-1489599102910-59206b8ca314?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 5,
      title: 'Pulp Fiction',
      year: 1994,
      rating: '8.9',
      genre: 'Crime, Drama',
      duration: '2h 34m',
      director: 'Quentin Tarantino',
      cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
      plot: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
      poster:
        'https://images.unsplash.com/photo-1489599102910-59206b8ca314?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 6,
      title: 'The Godfather',
      year: 1972,
      rating: '9.2',
      genre: 'Crime, Drama',
      duration: '2h 55m',
      director: 'Francis Ford Coppola',
      cast: ['Marlon Brando', 'Al Pacino', 'James Caan'],
      plot: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
      poster:
        'https://thfvnext.bing.com/th/id/OIP.Nf4HBjqFmfH7RJWb-dJCPQHaEo?w=249&h=180&c=7&r=0&o=7&cb=thfvnext&pid=1.7&rm=3',
    },
    {
      id: 7,
      title: 'Inception',
      year: 2010,
      rating: '8.8',
      genre: 'Sci-Fi, Action',
      duration: '2h 28m',
      director: 'Christopher Nolan',
      cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Ellen Page'],
      plot: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
      poster:
        'https://images.unsplash.com/photo-1489599102910-59206b8ca314?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 8,
      title: 'The Dark Knight',
      year: 2008,
      rating: '9.0',
      genre: 'Action, Crime, Drama',
      duration: '2h 32m',
      director: 'Christopher Nolan',
      cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
      plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
      poster:
        'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 9,
      title: 'Interstellar',
      year: 2014,
      rating: '8.6',
      genre: 'Adventure, Drama, Sci-Fi',
      duration: '2h 49m',
      director: 'Christopher Nolan',
      cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
      plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      poster:
        'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 11,
      title: 'The Shawshank Redemption',
      year: 1994,
      rating: '9.3',
      genre: 'Drama',
      duration: '2h 22m',
      director: 'Frank Darabont',
      cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
      plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      poster:
        'https://images.unsplash.com/photo-1489599102910-59206b8ca314?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 12,
      title: 'Pulp Fiction',
      year: 1994,
      rating: '8.9',
      genre: 'Crime, Drama',
      duration: '2h 34m',
      director: 'Quentin Tarantino',
      cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
      plot: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
      poster:
        'https://images.unsplash.com/photo-1489599102910-59206b8ca314?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 13,
      title: 'The Godfather',
      year: 1972,
      rating: '9.2',
      genre: 'Crime, Drama',
      duration: '2h 55m',
      director: 'Francis Ford Coppola',
      cast: ['Marlon Brando', 'Al Pacino', 'James Caan'],
      plot: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
      poster:
        'https://thfvnext.bing.com/th/id/OIP.Nf4HBjqFmfH7RJWb-dJCPQHaEo?w=249&h=180&c=7&r=0&o=7&cb=thfvnext&pid=1.7&rm=3',
    },
    {
      id: 14,
      title: 'Inception',
      year: 2010,
      rating: '8.8',
      genre: 'Sci-Fi, Action',
      duration: '2h 28m',
      director: 'Christopher Nolan',
      cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Ellen Page'],
      plot: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
      poster:
        'https://images.unsplash.com/photo-1489599102910-59206b8ca314?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 15,
      title: 'The Dark Knight',
      year: 2008,
      rating: '9.0',
      genre: 'Action, Crime, Drama',
      duration: '2h 32m',
      director: 'Christopher Nolan',
      cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
      plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
      poster:
        'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 16,
      title: 'Interstellar',
      year: 2014,
      rating: '8.6',
      genre: 'Adventure, Drama, Sci-Fi',
      duration: '2h 49m',
      director: 'Christopher Nolan',
      cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
      plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      poster:
        'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 17,
      title: 'The Shawshank Redemption',
      year: 1994,
      rating: '9.3',
      genre: 'Drama',
      duration: '2h 22m',
      director: 'Frank Darabont',
      cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
      plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      poster:
        'https://images.unsplash.com/photo-1489599102910-59206b8ca314?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 18,
      title: 'Pulp Fiction',
      year: 1994,
      rating: '8.9',
      genre: 'Crime, Drama',
      duration: '2h 34m',
      director: 'Quentin Tarantino',
      cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
      plot: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
      poster:
        'https://images.unsplash.com/photo-1489599102910-59206b8ca314?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 19,
      title: 'The Godfather',
      year: 1972,
      rating: '9.2',
      genre: 'Crime, Drama',
      duration: '2h 55m',
      director: 'Francis Ford Coppola',
      cast: ['Marlon Brando', 'Al Pacino', 'James Caan'],
      plot: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
      poster:
        'https://thfvnext.bing.com/th/id/OIP.Nf4HBjqFmfH7RJWb-dJCPQHaEo?w=249&h=180&c=7&r=0&o=7&cb=thfvnext&pid=1.7&rm=3',
    },
  ];
};

export const searchMovies = async (query) => {
  // In a real app, this would be a fetch to your API with the query
  const allMovies = await getMovies();
  return allMovies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(query.toLowerCase()) ||
      movie.genre.toLowerCase().includes(query.toLowerCase()) ||
      movie.director.toLowerCase().includes(query.toLowerCase())
  );
};
