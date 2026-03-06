import { FontAwesome5 } from '@expo/vector-icons';
import React from 'react';
import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function GitHubProfile() {
const openLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      
      {/* Header */}
      <View style={styles.header}>
        <Image 
          source={{ uri: 'https://github.com/MunizVitor.png' }} 
          style={styles.avatar} 
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>Vitor Hugo Da Silva Muniz</Text>
          <Text style={styles.userHandle}>
            MunizVitor <Text style={styles.pronouns}>· he/him</Text>
          </Text>
        </View>
      </View>

      {/* Status */}
      <TouchableOpacity style={styles.statusBox}>
        <FontAwesome5 name="smile" size={14} color="#7d8590" regular />
        <Text style={styles.statusText}>Definir seu status</Text>
        <FontAwesome5 name="pen" size={12} color="#7d8590" style={styles.statusEditIcon} />
      </TouchableOpacity>

      {/* Bio */}
      <Text style={styles.bio}>
        Desenvolvedor Back-end - Java | SpringBoot | PostgreSQL |
      </Text>

      {/* Info List */}
      <View style={styles.infoList}>
        <View style={styles.infoItem}>
          <FontAwesome5 name="building" size={14} color="#7d8590" style={styles.iconCenter} regular />
          <Text style={styles.infoText}>@evoriloja</Text>
        </View>
        <TouchableOpacity style={styles.infoItem} onPress={() => openLink('mailto:vmuniz.dev@gmail.com')}>
          <FontAwesome5 name="envelope" size={14} color="#7d8590" style={styles.iconCenter} regular />
          <Text style={styles.infoLink}>vmuniz.dev@gmail.com</Text>
        </TouchableOpacity>
        <View style={styles.infoItem}>
          <FontAwesome5 name="linkedin" size={14} color="#7d8590" style={styles.iconCenter} brand />
          <Text style={styles.infoLink}>in/munizvitor </Text>
        </View>
        <View style={styles.infoItem}>
          <FontAwesome5 name="instagram" size={14} color="#7d8590" style={styles.iconCenter} brand />
          <Text style={styles.infoLink}>munvit</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <FontAwesome5 name="user" size={14} color="#7d8590" regular />
          <Text style={styles.statNumber}>01</Text>
          <Text style={styles.statLabel}>seguidores</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>25</Text>
          <Text style={styles.statLabel}>seguindo</Text>
        </View>
      </View>

      {/* Badges */}
      <View style={styles.achievements}>
        <View style={styles.badge}>
          <Image source={{ uri: 'https://github.githubassets.com/images/modules/profile/achievements/pull-shark-default.png' }} style={styles.badgeImage} />
        </View>
        <View style={styles.badge}>
          <Image source={{ uri: 'https://github.githubassets.com/images/modules/profile/achievements/yolo-default.png' }} style={styles.badgeImage} />
        </View>
        <View style={styles.badge}>
          <Image source={{ uri: 'https://github.githubassets.com/images/modules/profile/achievements/quickdraw-default.png' }} style={styles.badgeImage} />
        </View>
      </View>

      {/* ReadMe */}
      <Text style={styles.readmeHeader}>MunizVitor/ReadMe.md</Text>
      <View style={styles.readmeCard}>
        <View style={styles.readmeTitleContainer}>
          <FontAwesome5 name="book-open" size={12} color="#7d8590" />
          <Text style={styles.readmeTitle}>ReadMe.md</Text>
        </View>
        
        <View style={styles.readmeContent}>
          <Text style={styles.sectionTitle}>🚀 Projetos em Andamento</Text>
          <Text style={styles.paragraph}>Atualmente focado no desenvolvimento de soluções fullstack e mobile:</Text>
          
          <View style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listText}>
              <Text style={styles.bold}>ÉVORI</Text>: Sistema de gestão para varejo de moda.
            </Text>
            <View style={styles.tag}><Text style={styles.tagText}>Java</Text></View>
            <View style={styles.tag}><Text style={styles.tagText}>SQL</Text></View>
          </View>
          
          <View style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listText}>
              <Text style={styles.bold}>COMPANIN VTR</Text>: SaaS para contabilidade forense e gestão de casos.
            </Text>
            <View style={styles.tag}><Text style={styles.tagText}>SaaS</Text></View>
            <View style={styles.tag}><Text style={styles.tagText}>React</Text></View>
          </View>

          <View style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listText}>
              <Text style={styles.bold}>ClimTrack</Text>: Monitoramento de eventos climáticos extremos.
            </Text>
          </View>

          <Text style={[styles.sectionTitle, { marginTop: 16 }]}>🎓 Estudos</Text>
          <Text style={styles.paragraph}>Cursando Análise e Desenvolvimento de Sistemas (5º Período).</Text>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010409',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 1,
    borderColor: '#30363d',
    backgroundColor: '#161b22',
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: '600',
    color: '#e6edf3',
    marginBottom: 2,
  },
  userHandle: {
    fontSize: 18,
    color: '#7d8590',
  },
  pronouns: {
    fontSize: 14,
  },
  statusBox: {
    backgroundColor: '#161b22',
    borderWidth: 1,
    borderColor: '#30363d',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusText: {
    color: '#7d8590',
    fontSize: 14,
    marginLeft: 10,
    flex: 1,
  },
  statusEditIcon: {
    marginLeft: 'auto',
  },
  bio: {
    fontSize: 16,
    lineHeight: 24,
    color: '#e6edf3',
    marginBottom: 16,
  },
  infoList: {
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  iconCenter: {
    width: 20,
    textAlign: 'center',
    marginRight: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#e6edf3',
  },
  infoLink: {
    fontSize: 14,
    color: '#e6edf3',
    fontWeight: '600',
  },
  stats: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statNumber: {
    color: '#e6edf3',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 6,
    marginRight: 4,
  },
  statLabel: {
    color: '#7d8590',
    fontSize: 14,
  },
  achievements: {
    flexDirection: 'row',
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#161b22',
    borderWidth: 1,
    borderColor: '#30363d',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  badgeImage: {
    width: '100%',
    height: '100%',
  },
  readmeHeader: {
    fontSize: 12,
    color: '#7d8590',
    fontWeight: '600',
    marginBottom: 8,
    fontFamily: 'monospace',
  },
  readmeCard: {
    borderWidth: 1,
    borderColor: '#30363d',
    borderRadius: 6,
    overflow: 'hidden',
  },
  readmeTitleContainer: {
    backgroundColor: '#161b22',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
    flexDirection: 'row',
    alignItems: 'center',
  },
  readmeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e6edf3',
    marginLeft: 8,
  },
  readmeContent: {
    padding: 16,
    backgroundColor: '#010409',
  },
  sectionTitle: {
    fontSize: 16,
    color: '#e6edf3',
    fontWeight: 'bold',
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
    paddingBottom: 4,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    color: '#e6edf3',
    lineHeight: 22,
    marginBottom: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    flexWrap: 'wrap',
    paddingLeft: 8,
  },
  bullet: {
    color: '#e6edf3',
    fontSize: 14,
    marginRight: 6,
  },
  listText: {
    color: '#e6edf3',
    fontSize: 14,
  },
  bold: {
    fontWeight: 'bold',
  },
  tag: {
    backgroundColor: '#238636',
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 10,
    marginLeft: 6,
    marginTop: 2,
  },
  tagText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});