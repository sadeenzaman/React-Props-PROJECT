import React from 'react';
import ReactDOM from 'react-dom';

class Food extends React.Component {
  render() {
    return <h2>I am {this.props.type} type Food. People love me</h2>;
  }
}

const mycode = <Food type="Continental" />;

ReactDOM.render(mycode, document.getElementById('root'));
