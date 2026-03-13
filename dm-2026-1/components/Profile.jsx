import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Switch,
  Text, TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const IMAGE_1 = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200";
const IMAGE_2 = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200";

const Profile = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [name, setName] = useState('');
  const [currentImage, setCurrentImage] = useState(IMAGE_1);
  const dynamicStyles = getDynamicStyles(darkMode);

  const toggleImage = () => {
    setCurrentImage(prev => prev === IMAGE_1 ? IMAGE_2 : IMAGE_1);
  };

  const handleSave = () => {
    if (name.trim() === '') {
      Alert.alert("Atenção", "Por favor, insira seu nome antes de salvar.");
    } else {
      Alert.alert("Perfil Salvo!", `Nome: ${name}`);
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, dynamicStyles.container]}>
      {/* Header com Dark Mode integrado para manter o estilo do app */}
      <View style={[styles.header, dynamicStyles.headerBorder]}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="person-circle-outline" size={30} color={darkMode ? "#60A5FA" : "#2563EB"} />
          <Text style={[styles.title, dynamicStyles.text]}>Perfil Rápido</Text>
        </View>
        <View style={styles.switchContainer}>
          <Ionicons name={darkMode ? "moon" : "sunny"} size={22} color={darkMode ? "#FCD34D" : "#F59E0B"} />
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: "#CBD5E1", true: "#3B82F6" }}
            thumbColor={Platform.OS === 'ios' ? "#fff" : (darkMode ? "#60A5FA" : "#f4f3f4")}
            style={{ marginLeft: 8 }}
          />
        </View>
      </View>

      <View style={styles.content}>
        <View style={[styles.card, dynamicStyles.card]}>

          <View style={styles.imageContainer}>
            <Image
              source={{ uri: currentImage }}
              style={styles.profileImage}
              resizeMode="cover"
            />
            {/* Botão de Toggle da Imagem */}
            <TouchableOpacity
              style={[styles.refreshButton, dynamicStyles.iconContainer]}
              onPress={toggleImage}
              activeOpacity={0.7}
            >
              <Ionicons name="refresh" size={20} color={darkMode ? "#60A5FA" : "#2563EB"} />
            </TouchableOpacity>
          </View>

          <Text style={[styles.label, dynamicStyles.text]}>Nome Completo</Text>
          <TextInput
            style={[styles.input, dynamicStyles.input]}
            placeholder="Digite seu nome..."
            placeholderTextColor={darkMode ? "#64748B" : "#94A3B8"}
            value={name}
            onChangeText={setName}
            autoCorrect={false}
          />

          <TouchableOpacity
            style={[styles.saveButton, !name.trim() && styles.saveButtonDisabled]}
            onPress={handleSave}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>Salvar Perfil</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginLeft: 10,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    padding: 24,
    borderRadius: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    alignItems: 'center', // Centraliza conteúdo (flexbox)
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 30,
    marginTop: 10,
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70, // Faz a imagem ficar perfeitamente circular
    borderWidth: 4,
    borderColor: '#3B82F6',
  },
  refreshButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    width: '100%',
    height: 56,
    borderWidth: 1,
    borderRadius: 16, // Bordas arredondadas do input
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 30,
  },
  saveButton: {
    backgroundColor: '#2563EB', // Estilo colorido
    flexDirection: 'row',
    width: '100%',
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563EB',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  saveButtonDisabled: {
    backgroundColor: '#93C5FD',
    shadowOpacity: 0,
    elevation: 0,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  }
});

function getDynamicStyles(isDark) {
  return StyleSheet.create({
    container: {
      backgroundColor: isDark ? '#0F172A' : '#F8FAFC'
    },
    headerBorder: {
      borderBottomColor: isDark ? '#1E293B' : '#E2E8F0'
    },
    text: {
      color: isDark ? '#F8FAFC' : '#0F172A'
    },
    card: {
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      borderColor: isDark ? '#334155' : '#E2E8F0',
      borderWidth: 1,
    },
    iconContainer: {
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      borderColor: isDark ? '#334155' : '#FFFFFF',
    },
    input: {
      backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
      borderColor: isDark ? '#334155' : '#E2E8F0',
      color: isDark ? '#F8FAFC' : '#0F172A',
    }
  });
}

export default Profile;
