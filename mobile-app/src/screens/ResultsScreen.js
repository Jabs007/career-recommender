import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Modal,
} from 'react-native';
import { Card, Chip, Button, Divider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

const EligibilityBadge = ({ status }) => {
    const config = {
        Eligible: { color: '#10b981', icon: 'checkmark-circle', bg: '#d1fae5' },
        Aspirational: { color: '#f59e0b', icon: 'alert-circle', bg: '#fef3c7' },
        'Not Eligible': { color: '#ef4444', icon: 'close-circle', bg: '#fee2e2' },
    };

    const { color, icon, bg } = config[status] || config['Not Eligible'];

    return (
        <View style={[styles.badge, { backgroundColor: bg }]}>
            <Ionicons name={icon} size={16} color={color} />
            <Text style={[styles.badgeText, { color }]}>{status}</Text>
        </View>
    );
};

const ProgramCard = ({ program, onPress }) => {
    return (
        <TouchableOpacity onPress={onPress}>
            <Card style={styles.programCard}>
                <Card.Content>
                    <View style={styles.cardHeader}>
                        <View style={styles.cardTitleContainer}>
                            <Text style={styles.programName} numberOfLines={2}>
                                {program.program_name}
                            </Text>
                            <Text style={styles.institution}>{program.institution}</Text>
                        </View>
                        <EligibilityBadge status={program.eligibility_status} />
                    </View>

                    <View style={styles.chipContainer}>
                        <Chip icon="school" style={styles.chip} textStyle={styles.chipText}>
                            {program.program_type}
                        </Chip>
                        <Chip icon="briefcase" style={styles.chip} textStyle={styles.chipText}>
                            {program.department}
                        </Chip>
                    </View>

                    <View style={styles.scoreContainer}>
                        <View style={styles.scoreItem}>
                            <Ionicons name="analytics" size={16} color="#6366f1" />
                            <Text style={styles.scoreLabel}>Match</Text>
                            <Text style={styles.scoreValue}>
                                {(program.similarity_score * 100).toFixed(0)}%
                            </Text>
                        </View>
                        {program.job_market_demand && (
                            <View style={styles.scoreItem}>
                                <Ionicons name="trending-up" size={16} color="#10b981" />
                                <Text style={styles.scoreLabel}>Demand</Text>
                                <Text style={styles.scoreValue}>
                                    {program.job_market_demand.toFixed(1)}
                                </Text>
                            </View>
                        )}
                    </View>
                </Card.Content>
            </Card>
        </TouchableOpacity>
    );
};

export default function ResultsScreen({ route, navigation }) {
    const { results } = route.params;
    const [selectedProgram, setSelectedProgram] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [filter, setFilter] = useState('All');

    const recommendations = results.recommendations || [];
    const summary = results.analysis_summary || {};

    const filteredRecommendations = recommendations.filter((rec) => {
        if (filter === 'All') return true;
        return rec.eligibility_status === filter;
    });

    const openProgramDetails = (program) => {
        setSelectedProgram(program);
        setModalVisible(true);
    };

    return (
        <View style={styles.container}>
            {/* Summary Header */}
            <View style={styles.summaryContainer}>
                <Text style={styles.summaryTitle}>Your Career Roadmap</Text>
                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{summary.total_programs_analyzed || 0}</Text>
                        <Text style={styles.statLabel}>Programs</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={[styles.statValue, { color: '#10b981' }]}>
                            {summary.eligible_programs || 0}
                        </Text>
                        <Text style={styles.statLabel}>Eligible</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={[styles.statValue, { color: '#f59e0b' }]}>
                            {summary.aspirational_programs || 0}
                        </Text>
                        <Text style={styles.statLabel}>Aspirational</Text>
                    </View>
                </View>
            </View>

            {/* Filters */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
                {['All', 'Eligible', 'Aspirational', 'Not Eligible'].map((status) => (
                    <Chip
                        key={status}
                        selected={filter === status}
                        onPress={() => setFilter(status)}
                        style={[styles.filterChip, filter === status && styles.filterChipSelected]}
                        textStyle={filter === status && styles.filterChipTextSelected}
                    >
                        {status}
                    </Chip>
                ))}
            </ScrollView>

            {/* Results List */}
            <ScrollView style={styles.resultsList}>
                {filteredRecommendations.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Ionicons name="search-outline" size={64} color="#cbd5e1" />
                        <Text style={styles.emptyText}>No programs found</Text>
                    </View>
                ) : (
                    filteredRecommendations.map((program, index) => (
                        <ProgramCard
                            key={index}
                            program={program}
                            onPress={() => openProgramDetails(program)}
                        />
                    ))
                )}
            </ScrollView>

            {/* Program Details Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <ScrollView>
                            {selectedProgram && (
                                <>
                                    <View style={styles.modalHeader}>
                                        <Text style={styles.modalTitle}>{selectedProgram.program_name}</Text>
                                        <TouchableOpacity onPress={() => setModalVisible(false)}>
                                            <Ionicons name="close" size={28} color="#64748b" />
                                        </TouchableOpacity>
                                    </View>

                                    <Text style={styles.modalInstitution}>{selectedProgram.institution}</Text>

                                    <EligibilityBadge status={selectedProgram.eligibility_status} />

                                    {selectedProgram.eligibility_reason && (
                                        <View style={styles.reasonContainer}>
                                            <Text style={styles.reasonText}>{selectedProgram.eligibility_reason}</Text>
                                        </View>
                                    )}

                                    <Divider style={styles.divider} />

                                    <View style={styles.detailSection}>
                                        <Text style={styles.detailLabel}>Department</Text>
                                        <Text style={styles.detailValue}>{selectedProgram.department}</Text>
                                    </View>

                                    <View style={styles.detailSection}>
                                        <Text style={styles.detailLabel}>Program Type</Text>
                                        <Text style={styles.detailValue}>{selectedProgram.program_type}</Text>
                                    </View>

                                    {selectedProgram.cluster_subjects && selectedProgram.cluster_subjects.length > 0 && (
                                        <View style={styles.detailSection}>
                                            <Text style={styles.detailLabel}>Cluster Subjects</Text>
                                            <View style={styles.subjectsList}>
                                                {selectedProgram.cluster_subjects.map((subject, idx) => (
                                                    <Chip key={idx} style={styles.subjectChip}>
                                                        {subject}
                                                    </Chip>
                                                ))}
                                            </View>
                                        </View>
                                    )}

                                    {selectedProgram.salary_range && (
                                        <View style={styles.detailSection}>
                                            <Text style={styles.detailLabel}>Expected Salary Range</Text>
                                            <Text style={styles.detailValue}>
                                                Entry: KES {selectedProgram.salary_range.entry?.min?.toLocaleString()} - {selectedProgram.salary_range.entry?.max?.toLocaleString()}
                                            </Text>
                                            <Text style={styles.detailValue}>
                                                Mid-Career: KES {selectedProgram.salary_range.mid?.min?.toLocaleString()} - {selectedProgram.salary_range.mid?.max?.toLocaleString()}
                                            </Text>
                                        </View>
                                    )}
                                </>
                            )}
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    summaryContainer: {
        backgroundColor: '#4f46e5',
        padding: 20,
        paddingTop: 40,
    },
    summaryTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 16,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 28,
        fontWeight: '800',
        color: '#ffffff',
    },
    statLabel: {
        fontSize: 12,
        color: '#e0e7ff',
        marginTop: 4,
    },
    filterContainer: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#ffffff',
    },
    filterChip: {
        marginRight: 8,
        backgroundColor: '#f1f5f9',
    },
    filterChipSelected: {
        backgroundColor: '#4f46e5',
    },
    filterChipTextSelected: {
        color: '#ffffff',
    },
    resultsList: {
        flex: 1,
        padding: 16,
    },
    programCard: {
        marginBottom: 12,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    cardTitleContainer: {
        flex: 1,
        marginRight: 12,
    },
    programName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: 4,
    },
    institution: {
        fontSize: 13,
        color: '#64748b',
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '600',
        marginLeft: 4,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 12,
    },
    chip: {
        marginRight: 8,
        marginBottom: 4,
        height: 28,
    },
    chipText: {
        fontSize: 11,
    },
    scoreContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f1f5f9',
    },
    scoreItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    scoreLabel: {
        fontSize: 12,
        color: '#64748b',
        marginLeft: 4,
        marginRight: 6,
    },
    scoreValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1e293b',
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 16,
        color: '#94a3b8',
        marginTop: 16,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#ffffff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        maxHeight: '80%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1e293b',
        flex: 1,
        marginRight: 12,
    },
    modalInstitution: {
        fontSize: 14,
        color: '#64748b',
        marginBottom: 16,
    },
    reasonContainer: {
        backgroundColor: '#fef3c7',
        padding: 12,
        borderRadius: 8,
        marginTop: 12,
    },
    reasonText: {
        fontSize: 13,
        color: '#92400e',
    },
    divider: {
        marginVertical: 16,
    },
    detailSection: {
        marginBottom: 16,
    },
    detailLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#64748b',
        textTransform: 'uppercase',
        marginBottom: 6,
    },
    detailValue: {
        fontSize: 14,
        color: '#1e293b',
        marginBottom: 4,
    },
    subjectsList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    subjectChip: {
        marginRight: 8,
        marginBottom: 8,
    },
});
