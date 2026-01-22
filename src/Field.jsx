// import styles from './field.module.css'
import { Component } from 'react'
import { connect } from 'react-redux'
import PropTypes from 'prop-types';

// отображение поля
class FieldContainer extends Component {

    render() {
        const {field, onCellClick} = this.props

        return (
            <div className="grid grid-cols-3 gap-2 justify-center my-24 mx-auto">
                {field.map((item, index) => (
                    <button
                        key={index}
                        className="w-16 h-16 text-2xl font-bold border-2 border-gray-600 rounded bg-white cursor-pointer transition-transform hover:scale-102 hover:bg-gray-100 disabled:cursor-not-allowed disabled:bg-gray-100"
                        onClick={() => onCellClick(index)} // Передача индекса по клику
                    >{item}
                    </button>
                ))}
            </div>
        )
    }
}

// подключение к redux для получения массива field
const mapStateToProps = (state) => ({
    field: state.field
})

export default connect(mapStateToProps)(FieldContainer)
