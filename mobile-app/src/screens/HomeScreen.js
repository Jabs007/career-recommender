import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';
import { TextInput, Button, Card, Chip } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { careerApi } from '../services/api';

const GRADES = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'E'];

const SUBJECTS = [
    { key: 'mean_grade', label: 'Mean Grade', required: true },
    { key: 'mathematics', label: 'Mathematics', required: true },
    { key: 'english', label: 'English', required: true },
    { key: 'kiswahili', label: 'Kiswahili', required: true },
    { key: 'biology', label: 'Biology', required: false },
    { key: 'chemistry', label: 'Chemistry', required: false },
    { key: 'physics', label: 'Physics', required: false },
    { key: 'geography', label: 'Geography', required: false },
    { key: 'history', label: 'History', required: false },
    { key: 'cre', label: 'CRE', required: false },
    { key: 'business', label: 'Business Studies', required: false },
    { key: 'agriculture', label: 'Agriculture', required: false },
];

export default function HomeScreen({ navigation }) {
    const [careerInterest, setCareerInterest] = useState('');
    const [grades, setGrades] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleGradeChange = (subject, grade) => {
        setGrades({ ...grades, [subject]: grade });
    };

    const handleSubmit = async () => {
        // Validation
        const requiredSubjects = SUBJECTS.filter(s => s.required);
        const missingSubjects = requiredSubjects.filter(s => !grades[s.key]);

        if (missingSubjects.length > 0) {
            setError(`Please fill in: ${missingSubjects.map(s => s.label).join(', ')}`);
            return;
        }

        if (!careerInterest.trim()) {
            setError('Please describe your career interest');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const results = await careerApi.getRecommendations(careerInterest, grades, 15);
            navigation.navigate('Results', { results });
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to get recommendations. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>🎓 AI Career Roadmap</Text>
                <Text style={styles.subtitle}>
                    Discover your perfect career path based on your KCSE results and interests
                </Text>
            </View>

            <Card style={styles.card}>
                <Card.Content>
                    <Text style={styles.sectionTitle}>Career Interest</Text>
                    <TextInput
                        mode="outlined"
                        label="What's your dream career?"
                        placeholder="e.g., I want to build apps that help farmers"
                        value={careerInterest}
                        onChangeText={setCareerInterest}
                        multiline
                        numberOfLines={3}
                        style={styles.textInput}
                    />
                </Card.Content>
            </Card>

            <Card style={styles.card}>
                <Card.Content>
                    <Text style={styles.sectionTitle}>KCSE Results</Text>

                    {SUBJECTS.map((subject) => (
                        <View key={subject.key} style={styles.gradeRow}>
                            <Text style={styles.subjectLabel}>
                                {subject.label}
                                {subject.required && <Text style={styles.required}> *</Text>}
                            </Text>
                            <View style={styles.pickerContainer}>
                                <Picker
                                    selectedValue={grades[subject.key] || ''}
                                    onValueChange={(value) => handleGradeChange(subject.key, value)}
                                    style={styles.picker}
                                >
                                    <Picker.Item label="Select" value="" />
                                    {GRADES.map((grade) => (
                                        <Picker.Item key={grade} label={grade} value={grade} />
                                    ))}
                                </Picker>
                            </View>
                        </View>
                    ))}
                </Card.Content>
            </Card>

            {error && (
                <Card style={[styles.card, styles.errorCard]}>
                    <Card.Content>
                        <Text style={styles.errorText}>{error}</Text>
                    </Card.Content>
                </Card>
            )}

            <Button
                mode="contained"
                onPress={handleSubmit}
                loading={loading}
                disabled={loading}
                style={styles.submitButton}
                contentStyle={styles.submitButtonContent}
            >
                Get Recommendations
            </Button>

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    Powered by AI • KUCCPS Data • Live Job Market
                </Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    header: {
        padding: 24,
        paddingTop: 40,
        backgroundColor: '#4f46e5',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#ffffff',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#e0e7ff',
        lineHeight: 20,
    },
    card: {
        margin: 16,
        marginBottom: 8,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
        color: '#1e293b',
    },
    textInput: {
        backgroundColor: '#ffffff',
    },
    gradeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    subjectLabel: {
        fontSize: 14,
        color: '#475569',
        flex: 1,
    },
    required: {
        color: '#ef4444',
    },
    pickerContainer: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#cbd5e1',
        borderRadius: 8,
        backgroundColor: '#ffffff',
    },
    picker: {
        height: 40,
    },
    submitButton: {
        margin: 16,
        marginTop: 8,
        backgroundColor: '#4f46e5',
    },
    submitButtonContent: {
        paddingVertical: 8,
    },
    errorCard: {
        backgroundColor: '#fef2f2',
        borderColor: '#ef4444',
        borderWidth: 1,
    },
    errorText: {
        color: '#dc2626',
        fontSize: 14,
    },
    footer: {
        padding: 24,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: '#94a3b8',
    },
});
