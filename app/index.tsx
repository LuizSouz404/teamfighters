import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, StyleSheet, ImageBackground, StatusBar } from 'react-native';

import { Button } from '../components/button';

export default function HomeScreen() {
  return (
    <ImageBackground source={require("../assets/background.png")} style={styles.background} resizeMode="cover">
        <LinearGradient 
            colors={['#00000001', '#000000']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <View style={styles.content}>
                <Text style={styles.contentText}>O caminho para o próximo desafio começa aqui.</Text>

                <Button>
                    <Text style={{ }}>Continuar</Text>
                </Button>
            </View>
        </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: '100%',
        height: '100%',
        backgroundColor: '#000000',
    },
    container: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        height: 200
    },
    content: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 20,
        marginHorizontal: 20,
        marginVertical: 80
    },
    contentText: {
        textAlign: 'center',
        color: '#fff',
        fontSize: 24,
        fontFamily: 'Oswald_400Regular'
    },
    button: {
        width: '100%',
    }
});
