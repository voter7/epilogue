import { Component } from 'react'
import { connect } from 'react-redux'
// import styles from './information.module.css'
import PropTypes from 'prop-types';


// текущий игрок или статус игры
class InformationContainer extends Component {

    render() {
        const {currentPlayer, isDraw, isGameEnded} = this.props
        let message = '';

        if(isDraw) {
            message = 'Ничья';
        } else if(isGameEnded) {
            message = `Победа: ${currentPlayer}`;
        } else {
            message = `Ходит: ${currentPlayer}`;
        }
        return (
            <div className="p-3 text-center font-bold text-lg bg-gray-200 rounded shadow mx-auto mb-4 max-w-xs">{message}</div>
        )
    }
}

// подключение к redux для получения статуса игры
const mapStateToProps = (state) => ({
    currentPlayer: state.currentPlayer,
    isDraw: state.isDraw,
    isGameEnded: state.isGameEnded
})


export default connect(mapStateToProps)(InformationContainer)
