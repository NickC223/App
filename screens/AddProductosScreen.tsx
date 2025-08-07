import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Button, Image, TouchableOpacity, Alert, TextInput } from "react-native";
import axios from "axios";
import * as ImagePicker from "expo-image-picker";

export default function AddProductosScreen({ navigation }) {
    const [nombre, setNombre] = useState('');
    const [precio, setPrecio] = useState('');
    const [imagen, setImagen] = useState(null);

    const seleccionarImagen = async () => {
        const options = {
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        }

        const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permiso.granted) {
            Alert.alert('Permiso denegado', 'Necesitas permitir el acceso a la galería para seleccionar una imagen');
            return;
        }
        Alert.alert('Seleccionar Imagen', 'Elige una imagen de tu galería', [
            {
                text: 'Galeria',
                onPress: async () => {
                    const result = await ImagePicker.launchImageLibraryAsync(options);
                    if (!result.canceled) {
                        setImagen(result.assets[0]);
                    } else {
                        Alert.alert('No se seleccionó ninguna imagen');
                    }
                }
            },
            {
                text: 'Camara',
                onPress: async () => {
                    const result = await ImagePicker.launchCameraAsync(options);
                    if (!result.canceled) {
                        setImagen(result.assets[0]);
                    } else {
                        Alert.alert('No se tomó ninguna foto');
                    }
                }
            },
            {
                text: 'Cancelar',
                style: 'cancel'
            }
        ]
    )};

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Agregar Producto</Text>
            <TextInput
                style={styles.input}
                placeholder="Nombre del producto"
                value={nombre}
                onChangeText={setNombre}
            />
            <TextInput
                style={styles.input}
                placeholder="Precio del producto"
                value={precio}
                onChangeText={setPrecio}
            />

            <TouchableOpacity onPress={seleccionarImagen}>
                <Text style={styles.buttonText}>Seleccionar Imagen</Text>
                (imagen && (
                    <Image
                        source={{ uri: imagen.uri }}
                        style={styles.imagen}
                    />
                ))
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => {
                    // Aquí puedes agregar la lógica para guardar el producto
                    Alert.alert('Producto agregado', `Nombre: ${nombre}, Precio: ${precio}`);
                    navigation.goBack();
                }}
            >
                <Text style={styles.buttonText}>Guardar Producto</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        marginBottom: 15,
        paddingHorizontal: 10,
    },
    button: {
        backgroundColor: '#007BFF',
        paddingVertical: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
    },
    imagen: {
        width: 100,
        height: 100,
        marginVertical: 10,
    }
})