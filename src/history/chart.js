import React, { Component } from 'react';
import { connect } from 'react-redux';
import ReactDOM from 'react-dom';

class ChartDetail extends Component {
  constructor(props) {
    super(props);
    this.chartRef = React.createRef();
    this.state = {
      factures: [],
    };
  }

  componentDidUpdate() {
    // var t = document.getElementById('today');
    // var m = document.getElementById('month');
    // var y = document.getElementById('year');

    if (this.props.activeUser.id === 1) {
      // let myChart;
      setTimeout(function () {
        document.getElementById('month').click();
      }, 300);

      ReactDOM.unmountComponentAtNode(document.getElementById('chart1'));

      document
        .getElementById('parent1')
        .setAttribute('class', 'col-lg-6 col-xl-4');
      document.getElementById('text1').innerHTML = 'COST PREDICTED';

      document
        .getElementById('Dashboard')
        .setAttribute('class', 'left-option active');
      document.getElementById('Cost').setAttribute('class', 'left-option');
      document
        .getElementById('Appliances')
        .setAttribute('class', 'left-option');
      document
        .getElementById('Usage-by-department')
        .setAttribute('class', 'left-option');
      document.getElementById('Emissions').setAttribute('class', 'left-option');

      document
        .getElementById('bd-docs-nav')
        .setAttribute('class', 'bd-links collapse');

      // Logic for setting up Chart.js chart

      if (window.yourChart != null) {
        window.yourChart.destroy();
      }

      // const ctx = this.chartRef.current.getContext('2d');

      // const configuration = {
      //   type: 'line',
      //   data: {
      //     //          labels: monthArr, // Set the labels to your data points
      //     datasets: [
      //       {
      //         label: 'My First dataset',
      //         fill: false,
      //         data: [5, 2, 3], // Set your data points here
      //         backgroundColor: 'rgba(75,192,192,0.4)',
      //         borderColor: 'rgba(75,192,192,1)',
      //         borderWidth: 1,
      //       },
      //     ],
      //   },
      //   options: {
      //     // Your chart options here
      //   },
      // };

      // logic for today button when the user is on dashboard

      // var t = document.getElementById("today");
      // ... rest of your logic
    } else if (this.props.activeUser.id === 2) {
      // ... rest of your logic
    }
  }

  render() {
    const { factures } = this.state;
    const { user } = this.props;
    return (
      <div>
        {/* Add a canvas element for Chart.js */}
        <canvas ref={this.chartRef}></canvas>
        <ul>
          {factures.map((facture) => {
            return (
              <li key={facture._id}>
                montantElectricity:{' '}
                {facture.montant_electricity || facture.montantElectricity} |
                montantGaz: {facture.montant_gaz || facture.montantGaz}
              </li>
            );
          })}
        </ul>

        {/* ... other components */}
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    user: state.users,
    activeUser: state.activeUser,
  };
};

const ConnectedChartDetail = connect(mapStateToProps)(ChartDetail)

export default ConnectedChartDetail;
