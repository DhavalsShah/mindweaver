import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  ActivityIndicator, 
  Platform,
  Image
} from 'react-native';
import { 
  useFonts, 
  SpaceGrotesk_400Regular, 
  SpaceGrotesk_600SemiBold,
  SpaceGrotesk_700Bold, 
  SpaceGrotesk_900Black 
} from '@expo-google-fonts/space-grotesk';
import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { 
  Zap, 
  Building2, 
  FlaskConical, 
  Check, 
  Repeat, 
  AlertTriangle, 
  Bell, 
  Settings 
} from 'lucide-react-native';

const BACKEND_URL = 'https://mindweaver-server-297167973687.us-central1.run.app/api/compile';

export default function App() {
  const [masteredDomain, setMasteredDomain] = useState('');
  const [targetSubject, setTargetSubject] = useState('');
  const [cognitiveLevel, setCognitiveLevel] = useState(1);
  const [activeNodes, setActiveNodes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userRebuttal, setUserRebuttal] = useState('');
  const [sabotageMessage, setSabotageMessage] = useState('');
  const [masteryAchieved, setMasteryAchieved] = useState(false);

  let [fontsLoaded] = useFonts({
    SpaceGrotesk_400Regular,
    SpaceGrotesk_600SemiBold,
    SpaceGrotesk_700Bold,
    SpaceGrotesk_900Black,
    Inter_400Regular,
    Inter_600SemiBold,
  });

  if (!fontsLoaded && Platform.OS !== 'web') {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator color="#ddb7ff" />
      </View>
    );
  }

  const handleCompile = async () => {
    if (!masteredDomain || !targetSubject) return;
    setLoading(true);
    setSabotageMessage('');
    setMasteryAchieved(false);
    try {
      const response = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          masteredDomain,
          targetSubject,
          cognitiveLevel,
          currentState: 'MAPPING',
        }),
      });
      const data = await response.json();
      if (data.state === 'MAPPING') {
        setActiveNodes(data.nodes || []);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCounter = async () => {
    if (!userRebuttal) return;
    setLoading(true);
    try {
      const response = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          masteredDomain,
          targetSubject,
          cognitiveLevel,
          userRebuttal,
          currentState: 'SABOTAGE',
        }),
      });
      const data = await response.json();
      if (data.mastery_achieved) {
          setMasteryAchieved(true);
          setSabotageMessage('');
          setUserRebuttal('');
          setCognitiveLevel(3);
      } else {
          alert('Counter logic insufficient. The logical flaw remains.');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInitiateSabotage = async () => {
      setLoading(true);
      try {
        const response = await fetch(BACKEND_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            masteredDomain,
            targetSubject,
            cognitiveLevel,
            currentState: 'SABOTAGE',
          }),
        });
        const data = await response.json();
        if (data.state === 'SABOTAGE') {
            setSabotageMessage(data.sabotage_prompt);
        }
      } catch (error) {
          console.error(error);
      } finally {
        setLoading(false);
      }
  };

  useEffect(() => {
    if (cognitiveLevel === 2 && activeNodes.length > 0 && !sabotageMessage && !masteryAchieved) {
        handleInitiateSabotage();
    }
  }, [cognitiveLevel, activeNodes]);

  return (
    <View style={styles.container}>
      {/* TopAppBar */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>MindWeaver</Text>
        </View>
        <View style={styles.navContainer}>
          <TouchableOpacity onPress={() => setCognitiveLevel(1)}>
            <Text style={[styles.navText, cognitiveLevel === 1 ? styles.navActive : styles.navInactive]}>Collision</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setCognitiveLevel(2)}>
            <Text style={[styles.navText, cognitiveLevel === 2 ? styles.navActive : styles.navInactive]}>Testing</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setCognitiveLevel(3)}>
            <Text style={[styles.navText, cognitiveLevel === 3 ? styles.navActive : styles.navInactive]}>Mastery</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton}><Bell size={20} color="#a855f7" /></TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}><Settings size={20} color="#a855f7" /></TouchableOpacity>
          <Image 
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzyeE_SsxBNDl6ZRaRE-nH2gatmj9GIqQfwhkGO0khmE_9juKALwVOacBO5Iuo__lnYSp5b7JX7SOHy4jvSYw3VBLVSTkMZ9qG59SBomcdcMyhIkLE0Pkpo4ufuFaU2DTkSbTz5DldlAEzoyoWPb9zEkK-rRNzZoCFk5nr3xpoMExAqcNFmlOkwd6m7VtVnyPhxWwbUKtuN6mivwgAtnRYbqTflJeGjowLXV2eMbiwqMBlU31ZtCCdY7KT5U7u8t4fTZzAscaZVy6h' }}
            style={styles.avatar}
          />
        </View>
      </View>

      <View style={styles.mainLayout}>
        {/* Left Pane: Input Engine */}
        <View style={styles.leftPane}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.paneHeader}>
              <Text style={styles.paneTitle}>Data Core</Text>
              <Text style={styles.paneSubtitle}>Initialize collision parameters to map conceptual overlaps.</Text>
            </View>

            <View style={styles.formContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Your Mastered Domain</Text>
                <View style={styles.inputWrapper}>
                  <View style={styles.inputIcon}><Building2 size={18} color="#988d9f" /></View>
                  <TextInput 
                    style={styles.textInput}
                    placeholder="e.g. React Native Architecture"
                    placeholderTextColor="#4d4354"
                    value={masteredDomain}
                    onChangeText={setMasteredDomain}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Target Subject</Text>
                <View style={styles.inputWrapper}>
                   <View style={styles.inputIcon}><FlaskConical size={18} color="#988d9f" /></View>
                  <TextInput 
                    style={styles.textInput}
                    placeholder="e.g. Cellular Mitosis"
                    placeholderTextColor="#4d4354"
                    value={targetSubject}
                    onChangeText={setTargetSubject}
                  />
                </View>
              </View>

              <TouchableOpacity 
                  style={[styles.compileButton, loading && { opacity: 0.5 }]}
                  onPress={handleCompile}
                  disabled={loading}
                >
                <Zap size={18} color="#490080" />
                <Text style={styles.compileButtonText}>{loading ? 'Compiling...' : 'Compile Collision'}</Text>
              </TouchableOpacity>

              <View style={styles.graphSection}>
                <Text style={styles.graphLabel}>Knowledge Graph</Text>
                <View style={styles.graphVisualContainer}>
                  <View style={styles.graphDots}>
                    <View style={[styles.graphDot, { backgroundColor: '#ddb7ff', shadowRadius: 10, shadowOpacity: 1, shadowColor: '#ddb7ff' }]} />
                    <View style={[styles.graphDot, { backgroundColor: '#4cd7f6', shadowRadius: 12, shadowOpacity: 1, shadowColor: '#4cd7f6' }]} />
                    <View style={[styles.graphDot, { backgroundColor: '#b76dff', shadowRadius: 15, shadowOpacity: 1, shadowColor: '#b76dff' }]} />
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Right Pane: Output Canvas */}
        <View style={styles.rightPane}>
          {Platform.OS === 'web' && (
            <View style={styles.patternLayer} />
          )}
          
          <ScrollView contentContainerStyle={styles.canvasContent}>
            {/* Progression Stepper */}
            <View style={styles.stepperContainer}>
              <View style={styles.stepperLineTrack} />
              <View style={[styles.stepperLineActive, { width: cognitiveLevel === 1 ? '0%' : cognitiveLevel === 2 ? '45%' : '90%' }]} />
              
              <View style={styles.step}>
                <View style={[styles.stepCircle, cognitiveLevel >= 1 ? styles.stepCircleActive : styles.stepCircleInactive]}>
                  {cognitiveLevel >= 1 ? <Check size={14} color="#490080" strokeWidth={4} /> : <View style={styles.stepDotInactive} />}
                </View>
                <Text style={[styles.stepLabel, cognitiveLevel >= 1 ? { color: '#ddb7ff' } : { color: '#4d4354' }]}>Mapping</Text>
              </View>

              <View style={styles.step}>
                <View style={[styles.stepCircle, cognitiveLevel >= 2 ? { borderColor: '#4cd7f6', borderWidth: 2 } : { borderColor: '#4d4354', borderWidth: 1 }]}>
                   {cognitiveLevel >= 2 ? <View style={styles.stepDotActiveCyan} /> : <View style={styles.stepDotInactive} />}
                </View>
                <Text style={[styles.stepLabel, cognitiveLevel >= 2 ? { color: '#4cd7f6' } : { color: '#4d4354' }]}>Achieved</Text>
              </View>

              <View style={styles.step}>
                <View style={[styles.stepCircle, cognitiveLevel >= 3 ? { borderColor: '#b76dff', backgroundColor: '#b76dff' } : { borderColor: '#4d4354', borderWidth: 1 }]}>
                  {cognitiveLevel >= 3 ? <Check size={14} color="#490080" strokeWidth={4} /> : <View style={styles.stepDotInactive} />}
                </View>
                <Text style={[styles.stepLabel, cognitiveLevel >= 3 ? { color: '#b76dff' } : { color: '#4d4354' }]}>Mastered</Text>
              </View>
            </View>

            <View style={styles.canvasHeader}>
              <Text style={styles.canvasTitle}>Active Mapping Matrix</Text>
              <View style={styles.syncIndicator}>
                <View style={styles.syncPulse} />
                <Text style={styles.syncText}>Live Sync</Text>
              </View>
            </View>

            {loading && <ActivityIndicator color="#4cd7f6" style={{ marginBottom: 32 }} />}

            <View style={styles.nodesList}>
              {activeNodes.map((node, index) => (
                <View key={index} style={styles.nodeCard}>
                  <View style={styles.nodeHalf}>
                    <View style={styles.nodeSourceHeader}>
                      <Text style={styles.nodeTag}>SOURCE</Text>
                      <Text style={styles.nodeTermPrimary}>{node.source}</Text>
                    </View>
                    <Text style={styles.nodeDescription}>{node.explanation}</Text>
                  </View>

                  <View style={styles.nodeDivider}>
                    <View style={styles.nodeDividerCircle}>
                      <Repeat size={16} color="#b76dff" />
                    </View>
                  </View>

                  <View style={styles.nodeHalf}>
                    <View style={styles.nodeTargetHeader}>
                       <Text style={styles.nodeTag}>TARGET</Text>
                       <Text style={styles.nodeTermSecondary}>{node.target}</Text>
                    </View>
                    <Text style={styles.nodeDescriptionFaded}>Structural overlap identified in cognitive core.</Text>
                  </View>
                </View>
              ))}
            </View>

            {activeNodes.length > 0 && cognitiveLevel < 2 && (
                <TouchableOpacity 
                    style={styles.masteryTrigger}
                    onPress={() => setCognitiveLevel(2)}
                >
                    <Text style={styles.masteryTriggerText}>Initiate Mastery Test</Text>
                </TouchableOpacity>
            )}

          </ScrollView>

          {/* Feynman Sabotage Section */}
          {cognitiveLevel === 2 && sabotageMessage && (
            <View style={styles.sabotageFooter}>
              <View style={styles.sabotageTitleRow}>
                <AlertTriangle size={18} color="#ffb4ab" />
                <Text style={styles.sabotageTitleText}>Sabotage Detected</Text>
              </View>
              <View style={styles.sabotagePromptBox}>
                <Text style={styles.sabotagePromptText}>"{sabotageMessage}"</Text>
              </View>
              <View style={styles.sabotageActionRow}>
                <TextInput 
                  style={styles.sabotageInput}
                  placeholder="Defend your mapping logic..."
                  placeholderTextColor="#4d4354"
                  value={userRebuttal}
                  onChangeText={setUserRebuttal}
                />
                <TouchableOpacity 
                  style={[styles.counterButton, loading && { opacity: 0.5 }]}
                  onPress={handleCounter}
                  disabled={loading}
                  >
                  <Text style={styles.counterButtonText}>{loading ? '...' : 'Counter'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {masteryAchieved && (
              <View style={styles.masteryOverlay}>
                  <View style={styles.masterySeal}>
                      <Text style={styles.masterySealTitle}>MASTERY ACHIEVED</Text>
                      <Text style={styles.masterySealSub}>Collision Logic Verified</Text>
                      <TouchableOpacity 
                        style={styles.resetButton}
                        onPress={() => { setMasteryAchieved(false); setCognitiveLevel(1); setActiveNodes([]); setMasteredDomain(''); setTargetSubject(''); }}
                      >
                          <Text style={styles.resetButtonText}>New Collision</Text>
                      </TouchableOpacity>
                  </View>
              </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b1326',
  },
  loaderContainer: {
    flex: 1, 
    backgroundColor: '#0b1326', 
    alignItems: 'center', 
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(168, 85, 247, 0.2)',
    backgroundColor: 'rgba(2, 6, 23, 0.8)',
    zIndex: 50,
  },
  logoText: {
    fontSize: 24,
    fontFamily: 'SpaceGrotesk_900Black',
    color: '#ddb7ff',
  },
  navContainer: {
    display: Platform.OS === 'web' ? 'flex' : 'none',
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  navText: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontFamily: 'SpaceGrotesk_700Bold',
    fontSize: 14,
  },
  navActive: {
    color: '#4cd7f6',
    borderBottomWidth: 2,
    borderBottomColor: '#4cd7f6',
  },
  navInactive: {
    color: '#94a3b8',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconButton: {
    padding: 8,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
    marginLeft: 8,
  },
  mainLayout: {
    flex: 1,
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
  },
  leftPane: {
    flex: Platform.OS === 'web' ? 0.35 : 1,
    borderRightWidth: Platform.OS === 'web' ? 1 : 0,
    borderRightColor: 'rgba(77, 67, 84, 0.3)',
    backgroundColor: 'rgba(19, 27, 46, 0.5)',
    padding: 24,
  },
  paneHeader: {
    marginBottom: 24,
  },
  paneTitle: {
    fontSize: 30,
    color: '#dae2fd',
    fontFamily: 'SpaceGrotesk_700Bold',
    marginBottom: 4,
  },
  paneSubtitle: {
    fontSize: 14,
    color: '#cfc2d6',
    fontFamily: 'Inter_400Regular',
  },
  formContainer: {
    gap: 24,
    marginBottom: 48,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 10,
    color: '#4cd7f6',
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontFamily: 'monospace',
    fontWeight: 'bold',
    opacity: 0.8,
  },
  inputWrapper: {
    position: 'relative',
  },
  inputIcon: {
    position: 'absolute',
    left: 12,
    top: 16,
    zIndex: 10,
  },
  textInput: {
    width: '100%',
    backgroundColor: '#171f33',
    borderBottomWidth: 1,
    borderBottomColor: '#4d4354',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingLeft: 40,
    color: '#dae2fd',
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
  },
  compileButton: {
    width: '100%',
    backgroundColor: '#b76dff',
    paddingVertical: 16,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
    // Note: React Native shadow config
    shadowColor: '#b76dff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  compileButtonText: {
    color: '#490080',
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_700Bold',
  },
  graphSection: {
    marginTop: 32,
  },
  graphLabel: {
    fontSize: 10,
    color: '#cfc2d6',
    textTransform: 'uppercase',
    marginBottom: 16,
    fontFamily: 'monospace',
  },
  graphVisualContainer: {
    height: 192,
    backgroundColor: 'rgba(23, 31, 51, 0.7)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(77, 67, 84, 0.2)',
    alignItems: 'center', 
    justifyContent: 'center',
    overflow: 'hidden',
  },
  graphDots: {
    flexDirection: 'row', 
    gap: 24, 
    alignItems: 'center',
  },
  graphDot: {
    width: 12, 
    height: 12, 
    borderRadius: 6,
  },
  rightPane: {
    flex: Platform.OS === 'web' ? 0.65 : 1,
    backgroundColor: '#0b1326',
    position: 'relative',
  },
  patternLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
    zIndex: 0,
    // Web only trick
    ...(Platform.OS === 'web' ? {
      backgroundImage: 'radial-gradient(circle at 1px 1px, #cfc2d6 1px, transparent 0)',
      backgroundSize: '32px 32px',
    } : {}),
  },
  canvasContent: {
    padding: 32,
    paddingBottom: 128,
    zIndex: 10,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(19, 27, 46, 0.8)',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(77, 67, 84, 0.2)',
    marginBottom: 48,
    position: 'relative',
  },
  stepperLineTrack: {
    position: 'absolute',
    top: '50%',
    left: 56,
    right: 56,
    height: 1,
    backgroundColor: 'rgba(77, 67, 84, 0.3)',
    marginTop: -4,
  },
  stepperLineActive: {
    position: 'absolute',
    top: '50%',
    left: 56,
    height: 2,
    backgroundColor: '#b76dff',
    marginTop: -4,
  },
  step: {
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(19, 27, 46, 1)',
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActive: {
    backgroundColor: '#ddb7ff',
  },
  stepCircleInactive: {
    borderWidth: 1,
    borderColor: '#4d4354',
  },
  stepDotActiveCyan: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4cd7f6',
  },
  stepDotInactive: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(77, 67, 84, 0.5)',
  },
  stepLabel: {
    fontSize: 9,
    fontFamily: 'monospace',
    textTransform: 'uppercase',
    marginTop: 4,
    fontWeight: 'bold',
  },
  canvasHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  canvasTitle: {
    fontSize: 24,
    color: '#dae2fd',
    fontFamily: 'SpaceGrotesk_700Bold',
  },
  syncIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#171f33',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(77, 67, 84, 0.3)',
  },
  syncPulse: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4cd7f6',
  },
  syncText: {
    fontSize: 10,
    color: '#cfc2d6',
    fontFamily: 'monospace',
  },
  nodesList: {
    gap: 32,
  },
  nodeCard: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    gap: 24,
    backgroundColor: 'rgba(23, 31, 51, 0.7)',
    borderRadius: 12,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(152, 141, 159, 0.2)',
    // Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  nodeHalf: {
    flex: 1,
    gap: 12,
  },
  nodeSourceHeader: {
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8,
  },
  nodeTargetHeader: {
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8,
  },
  nodeTag: {
    backgroundColor: '#222a3d',
    color: '#cfc2d6',
    fontSize: 9,
    fontFamily: 'monospace',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: 'rgba(77, 67, 84, 0.5)',
  },
  nodeTermPrimary: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ddb7ff',
    fontFamily: 'Inter_600SemiBold',
  },
  nodeTermSecondary: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4cd7f6',
    fontFamily: 'Inter_600SemiBold',
  },
  nodeDescription: {
    fontSize: 15,
    color: '#dae2fd',
    lineHeight: 24,
    fontFamily: 'Inter_400Regular',
    opacity: 0.8,
  },
  nodeDescriptionFaded: {
    fontSize: 15,
    color: '#dae2fd',
    lineHeight: 24,
    fontFamily: 'Inter_400Regular',
    opacity: 0.6,
  },
  nodeDivider: {
    display: Platform.OS === 'web' ? 'flex' : 'none',
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
  },
  nodeDividerCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#171f33',
    borderWidth: 1,
    borderColor: '#b76dff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  masteryTrigger: {
    marginTop: 48,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#4cd7f6',
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 100,
  },
  masteryTriggerText: {
    color: '#4cd7f6',
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontSize: 10,
    fontWeight: 'bold',
  },
  sabotageFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(6, 14, 32, 0.95)',
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 180, 171, 0.2)',
    zIndex: 50,
  },
  sabotageTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sabotageTitleText: {
    fontSize: 10,
    color: '#ffb4ab',
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontFamily: 'monospace',
  },
  sabotagePromptBox: {
    backgroundColor: '#171f33',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 2,
    borderLeftColor: '#ffb4ab',
    marginBottom: 16,
  },
  sabotagePromptText: {
    color: '#dae2fd',
    fontSize: 14,
    fontStyle: 'italic',
    fontFamily: 'Inter_400Regular',
  },
  sabotageActionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  sabotageInput: {
    flex: 1,
    backgroundColor: '#171f33',
    borderWidth: 1,
    borderColor: 'rgba(77, 67, 84, 0.5)',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#dae2fd',
    fontFamily: 'Inter_400Regular',
  },
  counterButton: {
    backgroundColor: '#ff4500',
    paddingHorizontal: 32,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontFamily: 'SpaceGrotesk_700Bold',
  },
  masteryOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(11, 19, 38, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 60,
  },
  masterySeal: {
    backgroundColor: '#0b1326',
    padding: 48,
    borderRadius: 16,
    borderWidth: 4,
    borderColor: '#4cd7f6',
    alignItems: 'center',
    shadowColor: '#4cd7f6',
    shadowRadius: 20,
    shadowOpacity: 0.5,
    elevation: 10,
  },
  masterySealTitle: {
    color: '#4cd7f6',
    fontSize: 36,
    fontFamily: 'SpaceGrotesk_700Bold',
    fontWeight: '900',
    marginBottom: 8,
  },
  masterySealSub: {
    color: '#4cd7f6',
    opacity: 0.6,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 4,
    fontWeight: 'bold',
  },
  resetButton: {
    marginTop: 32,
    backgroundColor: '#4cd7f6',
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 4,
  },
  resetButtonText: {
    color: '#0b1326',
    fontWeight: 'bold',
  }
});
