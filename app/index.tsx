import { StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';

export default function StartScreen() {
  const handleLogin = () => {
    router.push('/login');
  };

  const handleEmailSignup = () => {
    router.push('/register');
  };

  const handleGoogleSignup = () => {
    // TODO: Implement Google authentication
    console.log('Google signup pressed');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Image 
            source={require('@/assets/images/icon.png')} 
            style={styles.logo}
          />
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Onward</Text>
            <Text style={styles.tagline}>A place where you track your health</Text>
          </View>
        </View>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.googleButton} onPress={handleGoogleSignup}>
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.emailButton} onPress={handleEmailSignup}>
            <Text style={styles.emailButtonText}>Continue with Email</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity onPress={handleLogin}>
            <Text style={styles.loginLink}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'flex-start',
    paddingHorizontal: 32,
    width: '100%',
  },
  header: {
    alignItems: 'flex-start',
    marginBottom: 60,
  },
  logo: {
    width: 60,
    height: 60,
    marginBottom: 16,
  },
  titleContainer: {
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212528',
    marginBottom: 4,
  },
  tagline: {
    fontSize: 14,
    color: '#666',
  },
  buttonContainer: {
    gap: 12,
    width: '100%',
    maxWidth: 320,
    marginBottom: 24,
  },
  googleButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E9ECEF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  googleButtonText: {
    color: '#212528',
    fontSize: 14,
    fontWeight: '600',
  },
  emailButton: {
    backgroundColor: '#212528',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  emailButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 14,
    color: '#666',
  },
  loginLink: {
    fontSize: 14,
    color: '#212528',
    fontWeight: '600',
  },
});