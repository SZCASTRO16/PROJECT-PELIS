import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Dimensions,
    FlatList,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { getPopularMovies } from '../../src/api/movieService';

const { width } = Dimensions.get('window');

export default function ListaPelisScreen() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadMovies = async () => {
            try {
                const data = await getPopularMovies();
                setMovies(data.results);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        loadMovies();
    }, []);

    if (loading)
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#fff" />
                <Text style={styles.loadingText}>Cargando tus películas...</Text>
            </View>
        );

    const heroMovie = movies[0];

    return (
        <ScrollView style={styles.container}>

            {/* 🔥 HEADER MODERNO */}
            <View style={styles.headerContainer}>
                <Text style={styles.header}>LUJUSA</Text>
                <Text style={styles.headerHighlight}>MOVIE</Text>
            </View>

            {/* 🎬 HERO BANNER TIPO NETFLIX */}
            {heroMovie && (
                <TouchableOpacity style={styles.heroContainer}>
                    <Image
                        source={{ uri: `https://image.tmdb.org/t/p/w780/${heroMovie.backdrop_path}` }}
                        style={styles.heroImage}
                    />
                    <View style={styles.heroGradient} />
                    <Text style={styles.heroTitle}>{heroMovie.title}</Text>
                </TouchableOpacity>
            )}

            {/* 🟣 GRID MODERNO */}
            <Text style={styles.sectionTitle}>Populares</Text>

            <FlatList
                data={movies}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                scrollEnabled={false}
                columnWrapperStyle={{ justifyContent: "space-between", paddingHorizontal: 16 }}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.card}>
                        <Image
                            source={{ uri: `https://image.tmdb.org/t/p/w500/${item.poster_path}` }}
                            style={styles.poster}
                        />
                        <Text style={styles.movieTitle} numberOfLines={2}>
                            {item.title}
                        </Text>
                    </TouchableOpacity>
                )}
            />

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0a0a0a",
    },

    /* HEADER */
    headerContainer: {
        flexDirection: "row",
        paddingTop: 45,
        paddingHorizontal: 20,
        alignItems: "baseline",
    },
    header: {
        fontSize: 32,
        color: "#fff",
        fontWeight: "900",
        letterSpacing: 1,
    },
    headerHighlight: {
        fontSize: 32,
        color: "#a259ff",
        fontWeight: "900",
        marginLeft: 8,
    },

    /* HERO BANNER */
    heroContainer: {
        width: "100%",
        height: 220,
        marginTop: 20,
        borderRadius: 14,
        overflow: "hidden",
        alignSelf: "center",
    },
    heroImage: {
        width: "100%",
        height: "100%",
    },
    heroGradient: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.45)",
    },
    heroTitle: {
        position: "absolute",
        bottom: 16,
        left: 16,
        right: 16,
        color: "#fff",
        fontSize: 22,
        fontWeight: "700",
    },

    /* SECCIONES */
    sectionTitle: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "700",
        marginTop: 25,
        marginBottom: 12,
        paddingHorizontal: 16,
    },

    /* CARDS */
    card: {
        width: width / 3.4,
        marginBottom: 22,
    },
    poster: {
        width: "100%",
        height: 170,
        borderRadius: 12,
        backgroundColor: "#222",
        shadowColor: "#000",
        shadowOpacity: 0.4,
        shadowRadius: 6,
        elevation: 6,
    },
    movieTitle: {
        color: "#eee",
        fontSize: 13,
        marginTop: 6,
        fontWeight: "500",
    },

    /* LOADING */
    loadingContainer: {
        flex: 1,
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: "center",
    },
    loadingText: {
        marginTop: 12,
        color: "#bbb",
        fontSize: 15,
    },
});
