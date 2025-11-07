import { StyleSheet, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from './components/ProfileCard';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.content}>
          <ProfileCard
            name="Profil Adı 1"
            role="Rol 1"
            imageSource={require('./assets/resim1.jpg')}
          />
          <ProfileCard
            name="Profil Adı 2"
            role="Rol 2"
            imageSource={require('./assets/resim2.jpg')}
          />
          <ProfileCard
            name="Profil Adı 3"
            role="Rol 3"
            imageSource={require('./assets/resim3.jpg')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  content: {
    padding: 20,
  },
});