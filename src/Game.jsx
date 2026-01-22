import { Component } from 'react'
import { connect } from 'react-redux'
// import styles from './game.module.css'
import FieldContainer from './Field.jsx';
import InformationContainer from './Information.jsx';
import store from './store'; // импорт хранилища


class Game extends Component {

    constructor(props) {
        super(props)
    }

    // обработчик клика по ячейке
    handleCellClick = (index) => {
        const { field, currentPlayer, isGameEnded} = this.props
        if (field[index] !== '' || isGameEnded) return; // если ячейка уже занята или игра закончена - ничего не делаем

        const newField = [...field]; //копия массива
        newField[index] = currentPlayer; // записываем текущего игрока в выбранную ячейку

        this.props.dispatch({ type: 'SET_FIELD', payload: newField })  // обновляем состояние поля в хранилище
        this.checkGameStatus(newField); //проверяем есть-ли победитель, или ничья
    };

    // функция для проверки победителя или ничьи
    checkGameStatus = (newField) => {
        const {currentPlayer} = this.props
        const WIN_PATTERNS = [
            [0,1,2], [3,4,5], [6,7,8], // горизонталь
            [0,3,6], [1,4,7], [2,5,8], // вертикаль
            [0,4,8], [2,4,6]          // диагональ
        ];

    //Победитель
    const winner = WIN_PATTERNS.some(item => item.every(index => newField[index] === currentPlayer)); //возвращает true, если все элементы newField[index] равены currentPlayer

    //обновляем состояние isGameEnded, если есть победитель
    if (winner) {
        this.props.dispatch({ type: 'SET_IS_GAME_ENDED', payload: true});
        return;
    }

    //ничья
    const isFull = newField.every(cell => cell !== ''); //если каждая ячейка заполнена

    if (isFull) {
        // установка статуса ничьей и завершения игры
        this.props.dispatch({ type: 'SET_IS_DRAW', payload: true});
        this.props.dispatch({ type: 'SET_IS_GAME_ENDED', payload: true});
        return;
    }

        //переключаем текущего игрока на другого при каждом ходе
        const nextPlayer = currentPlayer === 'X' ? '0' : 'X';
        this.props.dispatch({ type: 'SET_CURRENT_PLAYER', payload: nextPlayer });
    }


    //функция, чтобы начать игру заново
    handleReset = () => {
        this.props.dispatch({ type: 'RESTART_GAME' });
    };


    render() {
        const {field, currentPlayer, isDraw, isGameEnded} = this.props
        return (
            <>
                <div className="text-center my-8"><button className="bg-green-500 text-white py-3 px-6 rounded shadow hover:bg-green-600 transition" onClick={this.handleReset}>Начать заново</button></div>
                <InformationContainer
                    currentPlayer={currentPlayer}
                    isDraw={isDraw}
                    isGameEnded={isGameEnded}/>
                <FieldContainer
                    field={field}
                    onCellClick={this.handleCellClick}/>
            </>
        )
    }
}

// подключение к redux для получения текущего состояния игры
const mapStateToProps = (state) => ({
    field: state.field,
    currentPlayer: state.currentPlayer,
    isGameEnded: state.isGameEnded,
    isDraw: state.isDraw
})

export default connect(mapStateToProps)(Game)
