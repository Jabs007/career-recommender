import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';
import { Card } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { careerApi } from '../services/api';

export default function ExploreScreen({ navigation }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [departments, setDepartments] = useState([]);
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [stats, setStats] = useState(null);

    useEffect(() => {
        loadDepartments();
        loadStats();
    }, []);

    const loadDepartments = async () => {
        try {
            const data = await careerApi.getDepartments();
            setDepartments(data);
        } catch (error) {
            console.error('Failed to load departments:', error);
        }
    };

    const loadStats = async () => {
        try {
            const data = await careerApi.getStatistics();
            setStats(data);
        } catch (error) {
            console.error('Failed to load stats:', error);
        }
    };

    const handleSearch = async () => {
        if (!searchQuery.trim()) return;

        setLoading(true);
        try {
            const data = await careerApi.searchPrograms(searchQuery);
            setSearchResults(data.programs || []);
        } catch (error) {
            console.error('Search failed:', error);
        } finally {
            setLoading(false);
        }
    };

    const departmentIcons = {
        'Information Technology': 'laptop',
        'Engineering': 'construct',
        'Healthcare': 'medical',
        'Business': 'briefcase',
        'Education': 'school',
        'Agriculture': 'leaf',
        'Law': 'scale',
        'Arts': 'color-palette',
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Explore Programs</Text>
                <Text style={styles.subtitle}>
                    Discover over {stats?.total_programs || '1,500+'} programs from {stats?.total_institutions || '50+'} institutions
                </Text>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={20} color="#94a3b8" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search programs..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        onSubmitEditing={handleSearch}
                    />
                    {loading && <ActivityIndicator size="small" color="#4f46e5" />}
                </View>
            </View>

            {/* Search Results */}
            {searchResults.length > 0 && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Search Results ({searchResults.length})</Text>
                    {searchResults.map((program, index) => (
                        <Card key={index} style={styles.programCard}>
                            <Card.Content>
                                <Text style={styles.programName}>{program.Programme}</Text>
                                <Text style={styles.programInstitution}>{program.Institution}</Text>
                                <Text style={styles.programDepartment}>{program.Department}</Text>
                            </Card.Content>
                        </Card>
                    ))}
                </View>
            )}

            {/* Departments */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Browse by Department</Text>
                <View style={styles.departmentGrid}>
                    {departments.map((dept, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.departmentCard}
                            onPress={() => {
                                setSearchQuery(dept);
                                handleSearch();
                            }}
                        >
                            <View style={styles.departmentIcon}>
                                <Ionicons
                                    name={departmentIcons[dept] || 'folder'}
                                    size={28}
                                    color="#4f46e5"
                                />
                            </View>
                            <Text style={styles.departmentName}>{dept}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {/* Statistics */}
            {stats && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Platform Statistics</Text>
                    <Card style={styles.statsCard}>
                        <Card.Content>
                            <View style={styles.statsRow}>
                                <View style={styles.statItem}>
                                    <Ionicons name="school" size={32} color="#4f46e5" />
                                    <Text style={styles.statValue}>{stats.total_programs}</Text>
                                    <Text style={styles.statLabel}>Programs</Text>
                                </View>
                                <View style={styles.statItem}>
                                    <Ionicons name="business" size={32} color="#10b981" />
                                    <Text style={styles.statValue}>{stats.total_institutions}</Text>
                                    <Text style={styles.statLabel}>Institutions</Text>
                                </View>
                                <View style={styles.statItem}>
                                    <Ionicons name="grid" size={32} color="#f59e0b" />
                                    <Text style={styles.statValue}>{stats.total_departments}</Text>
                                    <Text style={styles.statLabel}>Departments</Text>
                                </View>
                            </View>
                        </Card.Content>
                    </Card>
                </View>
            )}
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
    },
    searchContainer: {
        padding: 16,
        backgroundColor: '#ffffff',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8fafc',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    searchInput: {
        flex: 1,
        marginLeft: 12,
        fontSize: 16,
        color: '#1e293b',
    },
    section: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: 16,
    },
    programCard: {
        marginBottom: 12,
        elevation: 1,
    },
    programName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: 4,
    },
    programInstitution: {
        fontSize: 13,
        color: '#64748b',
        marginBottom: 2,
    },
    programDepartment: {
        fontSize: 12,
        color: '#94a3b8',
    },
    departmentGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    departmentCard: {
        width: '48%',
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        alignItems: 'center',
        elevation: 2,
    },
    departmentIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#eef2ff',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    departmentName: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1e293b',
        textAlign: 'center',
    },
    statsCard: {
        elevation: 2,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1e293b',
        marginTop: 8,
    },
    statLabel: {
        fontSize: 12,
        color: '#64748b',
        marginTop: 4,
    },
});
