import React, {useState} from 'react';
import { ScatterChartComponent } from "@visuallyjs/browser-ui-react";
import { getAirlineIcon } from './mockApi';

function getChartOptions(yAxisField, showBaggageInMarker) {
    const isVariance = yAxisField === 'departureVariance';
    const isLuggage = yAxisField === 'luggage';
    
    return {
        series: [
            {
                id: "flights",
                xAxisField: "price",
                yAxisField: yAxisField || "durationHours",
                resolveMarker: (point) => {
                    let m = getAirlineIcon(point.airline)
                    if (showBaggageInMarker) {
                        const stroke  = point.luggage === 1 ? "white" : "#12124c"
                        m = m.replace("<circle", `<circle stroke="${stroke}" stroke-width="3"`)
                    }
                    return m
                },
                markerSize: 28
            }
        ],
        xAxis: {
            title: {
                text:"Price ($)"
            },
            labelPrefix: "$"
        },
        yAxis: {
            title: {
                text: isVariance ? "Departure Variance (hours)" : (isLuggage ? "Baggage Allowance (bags)" : "Duration (hours)")
            },
            labelFormatter: (value) => {
                if (isLuggage) {
                    return `${value} bag${value === 1 ? '' : 's'}`;
                }
                const hours = Math.floor(value);
                const minutes = Math.round((value - hours) * 60);
                return `${hours}h${minutes}m`;
            }
        },
        tooltip: {
            format: "<b>{{point.airline}}</b>" +
                "<br/>Dep: {{point.departureTimeFormatted}}" +
                "<br/>Arr: {{point.arrivalTimeFormatted}}" +
                "<br/>{{point.duration}}" +
                "<br/>Bags: {{point.luggage}}" +
                "<br/><b>${{point.price}}</b>"
        }
    }
}

const FlightChart = ({ flights, showBaggageInMarker }) => {
    const [yAxisField, setYAxisField] = useState("durationHours");
    const [chartOptions, setChartOptions] = useState(() => getChartOptions("durationHours", showBaggageInMarker));

    if (!flights || flights.length === 0) {
        return null;
    }

    const handleYAxisChange = (e) => {
        const newVal = e.target.value;
        setYAxisField(newVal);
        setChartOptions(getChartOptions(newVal, showBaggageInMarker));
    };

    const styles = {
        container: {
            maxWidth: '1000px',
            margin: '0 auto 30px auto',
        },
        chartContainer: {
            height: '400px',
            backgroundColor: '#333',
            borderRadius: '8px',
            padding: '20px',
            border: '1px solid #555'
        },
        selectContainer: {
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            marginBottom: '10px',
            gap: '10px'
        },
        select: {
            padding: '5px 10px',
            borderRadius: '4px',
            backgroundColor: '#444',
            color: 'white',
            border: '1px solid #666',
            fontSize: '0.9rem'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.selectContainer}>
                <label style={{ fontSize: '0.85rem', color: '#aaa' }}>Y-Axis:</label>
                <select style={styles.select} value={yAxisField} onChange={handleYAxisChange}>
                    <option value="durationHours">Duration</option>
                    <option value="departureVariance">Departure Variance</option>
                    {/*<option value="luggage">Baggage Allowance</option>*/}
                </select>
            </div>
            <div style={styles.chartContainer}>
                <ScatterChartComponent data={flights} options={chartOptions} style={{ height: "100%" }} />
            </div>
        </div>
    );
};

export default FlightChart;
