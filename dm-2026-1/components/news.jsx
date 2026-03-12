import { View, Switch, ScrollView, Text, StyleSheet, SafeAreaView, Platform, StatusBar } from "react-native";
import { useState } from "react";
import { Ionicons } from '@expo/vector-icons';

const mockNews = [
  { id: 1, title: "Manutenção Preventiva", date: "Hoje, 10:00", description: "O elevador de serviço passará por manutenção preventiva hoje à tarde.", icon: "build-outline" },
  { id: 2, title: "Reunião de Condomínio", date: "Amanhã, 19:30", description: "Assembleia geral para discutir o orçamento anual. Sua presença é importante.", icon: "people-outline" },
  { id: 3, title: "Limpeza da Caixa D'água", date: "15 de Março", description: "Avisamos que haverá interrupção no fornecimento de água na quinta-feira.", icon: "water-outline" },
  { id: 4, title: "Novas Regras da Piscina", date: "12 de Março", description: "Confira o novo regulamento de uso da piscina aprovado pelo conselho.", icon: "help-buoy-outline" },
  { id: 5, title: "Entrega de Encomendas", date: "10 de Março", description: "Novo sistema de gestão de encomendas na portaria. Atualize seu cadastro.", icon: "cube-outline" },
];

const News = () => {
  const [darkMode, setDarkMode] = useState(false);
  const dynamicStyles = getDynamicStyles(darkMode);

  return (
    <SafeAreaView style={[styles.safeArea, dynamicStyles.container]}>
      <View style={[styles.header, dynamicStyles.headerBorder]}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="newspaper-outline" size={30} color={darkMode ? "#60A5FA" : "#2563EB"} />
          <Text style={[styles.title, dynamicStyles.text]}>Mural de Avisos</Text>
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

      <ScrollView 
        style={styles.scroll} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {mockNews.map((item) => (
          <View key={item.id} style={[styles.card, dynamicStyles.card]}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconContainer, dynamicStyles.iconContainer]}>
                <Ionicons name={item.icon} size={24} color={darkMode ? "#60A5FA" : "#2563EB"} />
              </View>
              <View style={styles.cardHeaderTexts}>
                <Text style={[styles.cardTitle, dynamicStyles.text]}>{item.title}</Text>
                <Text style={[styles.cardDate, dynamicStyles.subText]}>{item.date}</Text>
              </View>
            </View>
            <Text style={[styles.cardDescription, dynamicStyles.subText]}>{item.description}</Text>
          </View>
        ))}
        {/* Espaçador no final */}
        <View style={{ height: 20 }} />
      </ScrollView>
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  card: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardHeaderTexts: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardDate: {
    fontSize: 14,
    fontWeight: '600',
  },
  cardDescription: {
    fontSize: 15,
    lineHeight: 22,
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
    subText: {
      color: isDark ? '#94A3B8' : '#64748B'
    },
    card: {
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      borderColor: isDark ? '#334155' : '#E2E8F0',
      borderWidth: 1,
    },
    iconContainer: {
      backgroundColor: isDark ? 'rgba(96, 165, 250, 0.15)' : 'rgba(37, 99, 235, 0.1)',
    }
  });
}

export default News;