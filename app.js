//single element
const heading = React.createElement(
    'h1',
    {class: 'heading1'},
    'Hello from React JS'
)
const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(heading);

//nested element render
const parent = React.createElement(
    'div',
    {class: 'container'},
    React.createElement('div',{class: 'box'}, React.createElement('h1',{},'box1'))
)
root.render(parent);

//siblings elements render
const bigBox = React.createElement(
    'div',
    {class: 'bigBox'},
    [React.createElement(
        'div',
        {class: 'big'},
        React.createElement('div',{class: 'small'}, [React.createElement('h3',{class: 'bigText'},'Big'), React.createElement('h4',{class: 'smallText'},'Small')])
    ),
    React.createElement(
        'div',
        {class: 'big2'},
        'Big Box 2'
    )
    ]
)
root.render(bigBox);