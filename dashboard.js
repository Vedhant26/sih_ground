// Dashboard data and state management
class GroundwaterDashboard {
    constructor() {
        this.map = null;
        this.chart = null;
        this.wells = [];
        this.alerts = [];
        this.currentData = {};
        this.wellMarkers = [];
        
        // Initialize dashboard
        this.init();
    }

    init() {
        this.generateSampleData();
        this.initializeMap();
        this.initializeChart();
        this.populateSummaryCards();
        this.populateAlerts();
        this.setupEventListeners();
        this.updateLastUpdated();
        
        // Auto-refresh every 30 seconds
        setInterval(() => this.refreshData(), 30000);
    }

    generateSampleData() {
        // Generate sample well data
        this.wells = [
            {
                id: 'well_001',
                name: 'Well A-001',
                lat: 28.6139,
                lng: 77.2090,
                currentLevel: 15.2,
                normalLevel: 18.0,
                status: 'low',
                location: 'Delhi North',
                depth: 25.0,
                lastMaintenance: '2024-08-15',
                flowRate: 120,
                waterQuality: 'Good'
            },
            {
                id: 'well_002',
                name: 'Well B-002',
                lat: 28.6289,
                lng: 77.2065,
                currentLevel: 22.1,
                normalLevel: 20.0,
                status: 'normal',
                location: 'Delhi Central',
                depth: 30.0,
                lastMaintenance: '2024-09-01',
                flowRate: 180,
                waterQuality: 'Excellent'
            },
            {
                id: 'well_003',
                name: 'Well C-003',
                lat: 28.6000,
                lng: 77.2300,
                currentLevel: 8.5,
                normalLevel: 15.0,
                status: 'critical',
                location: 'Delhi South',
                depth: 20.0,
                lastMaintenance: '2024-07-20',
                flowRate: 45,
                waterQuality: 'Fair'
            },
            {
                id: 'well_004',
                name: 'Well D-004',
                lat: 28.6500,
                lng: 77.1800,
                currentLevel: 19.8,
                normalLevel: 18.5,
                status: 'normal',
                location: 'Delhi West',
                depth: 28.0,
                lastMaintenance: '2024-08-30',
                flowRate: 165,
                waterQuality: 'Good'
            },
            {
                id: 'well_005',
                name: 'Well E-005',
                lat: 28.5800,
                lng: 77.2500,
                currentLevel: 12.3,
                normalLevel: 16.0,
                status: 'low',
                location: 'Delhi East',
                depth: 22.0,
                lastMaintenance: '2024-08-10',
                flowRate: 95,
                waterQuality: 'Good'
            }
        ];

        // Generate time series data for charts
        this.generateTimeSeriesData();

        // Generate alerts
        this.generateAlerts();

        // Calculate summary data
        this.calculateSummaryData();
    }

    generateTimeSeriesData() {
        const now = new Date();
        const days = 30;
        
        this.timeSeriesData = {
            labels: [],
            waterLevels: [],
            rainfall: [],
            predictions: []
        };

        for (let i = days; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            
            this.timeSeriesData.labels.push(date.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
            }));
            
            // Generate realistic water level data with seasonal variation
            const baseLevel = 16 + Math.sin((i / 30) * Math.PI * 2) * 3;
            const noise = (Math.random() - 0.5) * 2;
            this.timeSeriesData.waterLevels.push(Math.max(5, baseLevel + noise));
            
            // Generate rainfall data
            this.timeSeriesData.rainfall.push(Math.random() * 20);
            
            // Generate predictions for next 7 days
            if (i <= 7) {
                const prediction = baseLevel + noise + (Math.random() - 0.5);
                this.timeSeriesData.predictions.push(Math.max(5, prediction));
            } else {
                this.timeSeriesData.predictions.push(null);
            }
        }
    }

    generateAlerts() {
        const now = new Date();
        
        this.alerts = {
            critical: [
                {
                    id: 'alert_001',
                    title: 'Critical Water Level - Well C-003',
                    message: 'Water level has dropped below 10 meters. Immediate attention required.',
                    time: new Date(now.getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
                    wellId: 'well_003'
                },
                {
                    id: 'alert_002',
                    title: 'Pump Failure Detected - Well A-001',
                    message: 'Abnormal flow rate detected. Check pump system immediately.',
                    time: new Date(now.getTime() - 4 * 60 * 60 * 1000), // 4 hours ago
                    wellId: 'well_001'
                }
            ],
            predictive: [
                {
                    id: 'pred_001',
                    title: 'Declining Trend - Well E-005',
                    message: 'Water level showing consistent decline over past week. Monitor closely.',
                    time: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
                    wellId: 'well_005'
                },
                {
                    id: 'pred_002',
                    title: 'Seasonal Low Expected',
                    message: 'Based on historical data, water levels may drop 15% in next month.',
                    time: new Date(now.getTime() - 6 * 60 * 60 * 1000), // 6 hours ago
                    wellId: null
                }
            ],
            recommendations: [
                {
                    id: 'rec_001',
                    title: 'Schedule Maintenance - Well C-003',
                    message: 'Last maintenance was 2 months ago. Schedule inspection and cleaning.',
                    time: new Date(now.getTime() - 8 * 60 * 60 * 1000), // 8 hours ago
                    wellId: 'well_003'
                },
                {
                    id: 'rec_002',
                    title: 'Install Additional Monitoring',
                    message: 'Consider installing automated sensors in Wells A-001 and E-005.',
                    time: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
                    wellId: null
                }
            ]
        };
    }

    calculateSummaryData() {
        const totalWells = this.wells.length;
        const avgLevel = this.wells.reduce((sum, well) => sum + well.currentLevel, 0) / totalWells;
        const criticalCount = this.wells.filter(well => well.status === 'critical').length;
        const lowCount = this.wells.filter(well => well.status === 'low').length;
        
        this.currentData = {
            averageLevel: avgLevel.toFixed(1),
            totalWells: totalWells,
            criticalWells: criticalCount,
            lowWells: lowCount,
            normalWells: totalWells - criticalCount - lowCount,
            forecastTrend: avgLevel > 15 ? 'Stable' : 'Declining',
            forecastConfidence: '85% confidence',
            riskLevel: criticalCount > 1 ? 'High' : lowCount > 1 ? 'Medium' : 'Low',
            riskFactors: this.calculateRiskFactors(),
            historicalComparison: this.calculateHistoricalComparison()
        };
    }

    calculateRiskFactors() {
        const factors = [];
        if (this.currentData.criticalWells > 0) factors.push('Critical wells detected');
        if (this.currentData.lowWells > 2) factors.push('Multiple low-level wells');
        if (this.timeSeriesData.rainfall[this.timeSeriesData.rainfall.length - 1] < 5) {
            factors.push('Low recent rainfall');
        }
        return factors.join(', ') || 'No major risk factors';
    }

    calculateHistoricalComparison() {
        // Simulate historical comparison
        const change = (Math.random() - 0.5) * 10;
        return `${change > 0 ? '+' : ''}${change.toFixed(1)}%`;
    }

    initializeMap() {
        // Initialize Leaflet map centered on Delhi
        this.map = L.map('map').setView([28.6139, 77.2090], 11);
        
        // Add OpenStreetMap tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(this.map);

        // Add well markers
        this.addWellMarkers();
    }

    addWellMarkers() {
        this.wellMarkers = [];
        
        this.wells.forEach(well => {
            // Create custom marker based on status
            const markerColor = this.getStatusColor(well.status);
            
            const marker = L.circleMarker([well.lat, well.lng], {
                radius: 10,
                fillColor: markerColor,
                color: '#fff',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.8
            }).addTo(this.map);

            // Add popup with well information
            marker.bindPopup(`
                <strong>${well.name}</strong><br>
                Current Level: ${well.currentLevel}m<br>
                Status: <span class="well-status ${well.status}">${well.status}</span><br>
                <button onclick="dashboard.showWellDetails('${well.id}')">View Details</button>
            `);

            // Add click event for detailed view
            marker.on('click', () => {
                this.showWellDetails(well.id);
            });

            this.wellMarkers.push({ marker, well });
        });
    }

    getStatusColor(status) {
        const colors = {
            normal: '#27ae60',
            low: '#f39c12',
            critical: '#e74c3c'
        };
        return colors[status] || '#95a5a6';
    }

    showWellDetails(wellId) {
        const well = this.wells.find(w => w.id === wellId);
        if (!well) return;

        const modal = document.getElementById('wellModal');
        const modalTitle = document.getElementById('modalWellName');
        const modalBody = document.getElementById('modalWellDetails');

        modalTitle.textContent = well.name;
        
        modalBody.innerHTML = `
            <div class="well-detail">
                <div class="well-detail-label">Status:</div>
                <div class="well-detail-value">
                    <span class="well-status ${well.status}">${well.status}</span>
                </div>
            </div>
            <div class="well-detail">
                <div class="well-detail-label">Current Water Level:</div>
                <div class="well-detail-value">${well.currentLevel} meters</div>
            </div>
            <div class="well-detail">
                <div class="well-detail-label">Normal Level:</div>
                <div class="well-detail-value">${well.normalLevel} meters</div>
            </div>
            <div class="well-detail">
                <div class="well-detail-label">Total Depth:</div>
                <div class="well-detail-value">${well.depth} meters</div>
            </div>
            <div class="well-detail">
                <div class="well-detail-label">Location:</div>
                <div class="well-detail-value">${well.location}</div>
            </div>
            <div class="well-detail">
                <div class="well-detail-label">Flow Rate:</div>
                <div class="well-detail-value">${well.flowRate} L/min</div>
            </div>
            <div class="well-detail">
                <div class="well-detail-label">Water Quality:</div>
                <div class="well-detail-value">${well.waterQuality}</div>
            </div>
            <div class="well-detail">
                <div class="well-detail-label">Last Maintenance:</div>
                <div class="well-detail-value">${new Date(well.lastMaintenance).toLocaleDateString()}</div>
            </div>
        `;

        modal.style.display = 'block';
    }

    initializeChart() {
        const ctx = document.getElementById('waterLevelChart').getContext('2d');
        
        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.timeSeriesData.labels,
                datasets: [
                    {
                        label: 'Water Level (m)',
                        data: this.timeSeriesData.waterLevels,
                        borderColor: '#3498db',
                        backgroundColor: 'rgba(52, 152, 219, 0.1)',
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Rainfall (mm)',
                        data: this.timeSeriesData.rainfall,
                        type: 'bar',
                        backgroundColor: 'rgba(46, 204, 113, 0.6)',
                        yAxisID: 'rainfall'
                    },
                    {
                        label: 'Prediction',
                        data: this.timeSeriesData.predictions,
                        borderColor: '#e74c3c',
                        backgroundColor: 'rgba(231, 76, 60, 0.1)',
                        borderDash: [5, 5],
                        fill: false,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        position: 'top'
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    x: {
                        display: true,
                        title: {
                            display: true,
                            text: 'Date'
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Water Level (meters)'
                        }
                    },
                    rainfall: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Rainfall (mm)'
                        },
                        grid: {
                            drawOnChartArea: false,
                        }
                    }
                }
            }
        });
    }

    populateSummaryCards() {
        // Current Water Level
        document.getElementById('currentLevel').textContent = this.currentData.averageLevel;
        document.getElementById('levelChange').textContent = this.currentData.historicalComparison;
        document.getElementById('levelChange').className = `metric-change ${
            this.currentData.historicalComparison.includes('+') ? 'positive' : 'negative'
        }`;
        
        const statusIndicator = document.getElementById('currentStatus');
        statusIndicator.className = `status-indicator ${this.currentData.riskLevel.toLowerCase()}`;

        // 7-Day Forecast
        document.getElementById('forecastTrend').textContent = this.currentData.forecastTrend;
        document.getElementById('forecastConfidence').textContent = this.currentData.forecastConfidence;

        // Risk Assessment
        document.getElementById('riskLevel').textContent = `${this.currentData.riskLevel} Risk`;
        document.getElementById('riskLevel').className = `risk-level ${this.currentData.riskLevel.toLowerCase()}`;
        document.getElementById('riskFactors').textContent = this.currentData.riskFactors;
        
        const riskIcon = document.getElementById('riskIcon');
        riskIcon.textContent = this.currentData.riskLevel === 'High' ? '🔴' : 
                              this.currentData.riskLevel === 'Medium' ? '🟡' : '🟢';

        // Historical Comparison
        document.getElementById('historicalComparison').textContent = this.currentData.historicalComparison;
        document.getElementById('historicalComparison').className = `comparison-value ${
            this.currentData.historicalComparison.includes('+') ? 'positive' : 'negative'
        }`;
    }

    populateAlerts() {
        const criticalContainer = document.getElementById('criticalAlerts');
        const predictiveContainer = document.getElementById('predictiveWarnings');
        const recommendationsContainer = document.getElementById('actionRecommendations');

        // Clear existing alerts
        criticalContainer.innerHTML = '';
        predictiveContainer.innerHTML = '';
        recommendationsContainer.innerHTML = '';

        // Populate critical alerts
        this.alerts.critical.forEach(alert => {
            const alertElement = this.createAlertElement(alert, 'critical');
            criticalContainer.appendChild(alertElement);
        });

        // Populate predictive warnings
        this.alerts.predictive.forEach(alert => {
            const alertElement = this.createAlertElement(alert, 'warning');
            predictiveContainer.appendChild(alertElement);
        });

        // Populate recommendations
        this.alerts.recommendations.forEach(alert => {
            const alertElement = this.createAlertElement(alert, 'info');
            recommendationsContainer.appendChild(alertElement);
        });

        // Update alert count
        const totalAlerts = this.alerts.critical.length + this.alerts.predictive.length + this.alerts.recommendations.length;
        document.getElementById('alertCount').textContent = totalAlerts;
    }

    createAlertElement(alert, type) {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert-item ${type}`;
        
        const timeStr = this.formatRelativeTime(alert.time);
        
        alertDiv.innerHTML = `
            <div class="alert-title">${alert.title}</div>
            <div class="alert-message">${alert.message}</div>
            <div class="alert-time">${timeStr}</div>
        `;

        // Add click event to show well details if wellId exists
        if (alert.wellId) {
            alertDiv.style.cursor = 'pointer';
            alertDiv.addEventListener('click', () => {
                this.showWellDetails(alert.wellId);
            });
        }

        return alertDiv;
    }

    formatRelativeTime(date) {
        const now = new Date();
        const diffMs = now - date;
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffHours / 24);

        if (diffDays > 0) {
            return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
        } else if (diffHours > 0) {
            return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        } else {
            const diffMinutes = Math.floor(diffMs / (1000 * 60));
            return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
        }
    }

    setupEventListeners() {
        // Modal close functionality
        const modal = document.getElementById('wellModal');
        const closeBtn = modal.querySelector('.close');
        
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });

        // Time range selector for chart
        document.getElementById('timeRange').addEventListener('change', (event) => {
            this.updateChartTimeRange(parseInt(event.target.value));
        });
    }

    updateChartTimeRange(days) {
        // Regenerate data for selected time range
        this.generateTimeSeriesData(days);
        this.chart.data.labels = this.timeSeriesData.labels.slice(-days);
        this.chart.data.datasets[0].data = this.timeSeriesData.waterLevels.slice(-days);
        this.chart.data.datasets[1].data = this.timeSeriesData.rainfall.slice(-days);
        this.chart.data.datasets[2].data = this.timeSeriesData.predictions.slice(-days);
        this.chart.update();
    }

    updateLastUpdated() {
        document.getElementById('lastUpdated').textContent = new Date().toLocaleString();
    }

    refreshData() {
        // Simulate data refresh
        this.generateSampleData();
        this.populateSummaryCards();
        this.populateAlerts();
        this.updateLastUpdated();
        
        // Update chart
        this.chart.data.datasets[0].data = this.timeSeriesData.waterLevels;
        this.chart.data.datasets[1].data = this.timeSeriesData.rainfall;
        this.chart.data.datasets[2].data = this.timeSeriesData.predictions;
        this.chart.update();

        // Update map markers
        this.wellMarkers.forEach(({ marker, well }) => {
            const updatedWell = this.wells.find(w => w.id === well.id);
            if (updatedWell) {
                marker.setStyle({
                    fillColor: this.getStatusColor(updatedWell.status)
                });
            }
        });
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new GroundwaterDashboard();
});