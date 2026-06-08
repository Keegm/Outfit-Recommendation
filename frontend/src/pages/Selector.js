//
// Outfit Recommender Project
// Selector JavaScript source code
//
// Author: Kyle Hong
// Version: 1.0
//
// imported Tooltip to start using tooltips
import { Tooltip } from 'react-tooltip';
import './Selector.css';

// props info is from App.js
// has a dropdown menu to change scale from 4 different choices
function Selector(props) {
  return (
    <div className="Selector">
        {/* Input box for naming clothing item. */}
        <input type="text" size="8" className="Selector-Text" onChange={props.onChangeName} />

        {/* Selector for categorizing type of clothing. */}
        <select onChange={props.onChangeType} value={props.value} className="Selector-Buttons" data-tooltip-id="Selector-scales-tooltip" data-tooltip-place="right">
          <option value="0">Tops</option>
          <option value="1">Pants</option>
          <option value="2">Shorts</option>
          <option value="3">Shoes</option>
        </select>

        {/* Selector for categorizing color of clothing. */}
        <select onChange={props.onChangeColor} value={props.value} className="Selector-Buttons-Right" data-tooltip-id="Selector-scales-tooltip" data-tooltip-place="right">
          <option value="0">Red</option>
          <option value="1">Green</option>
          <option value="2">Blue</option>
          <option value="3">Yellow</option>
          <option value="4">Black</option>
          <option value="5">White</option>
        </select>

        {/* Selector for categorizing season of clothing. */}
        <select onChange={props.onChangeSeason} value={props.value} className="Selector-Buttons-Right" data-tooltip-id="Selector-scales-tooltip" data-tooltip-place="right">
          <option value="0">Spring</option>
          <option value="1">Summer</option>
          <option value="2">Fall</option>
          <option value="3">Winter</option>
        </select>

        {/* Selector for categorizing weather of clothing. */}
        <select onChange={props.onChangeWeather} value={props.value} className="Selector-Buttons-Right" data-tooltip-id="Selector-scales-tooltip" data-tooltip-place="right">
          <option value="0">Clear</option>
          <option value="1">Sunny</option>
          <option value="2">Rainy</option>
          <option value="3">Stormy</option>
          <option value="4">Snow</option>
        </select>

        {/* Selector for categorizing material of clothing. */}
        <select onChange={props.onChangeMaterial} value={props.value} className="Selector-Buttons-Right" data-tooltip-id="Selector-scales-tooltip" data-tooltip-place="right">
          <option value="0">Cotton</option>
          <option value="1">Linen</option>
          <option value="2">Wool</option>
          <option value="3">Silk</option>
          <option value="4">Polyester</option>
          <option value="5">Nylon</option>
          <option value="6">Denim</option>
        </select>
        
        {/* Selector for categorizing pattern of clothing. */}
        <select onChange={props.onChangePattern} value={props.value} className="Selector-Buttons-Right" data-tooltip-id="Selector-scales-tooltip" data-tooltip-place="right">
          <option value="0">None</option>
          <option value="1">Stripes</option>
          <option value="2">Checker</option>
          <option value="3">Plaid</option>
          <option value="4">Polka Dots</option>
        </select>

        {/* Selector for categorizing style of clothing. */}
        <select onChange={props.onChangeStyle} value={props.value} className="Selector-Buttons-Right" data-tooltip-id="Selector-scales-tooltip" data-tooltip-place="right">
          <option value="0">Casual</option>
          <option value="1">Formal</option>
          <option value="2">Streetwear</option>
        </select>

        {/* Tooltip for Selector scale component */}
        <Tooltip id="Selector-scales-tooltip" >
          <p>Categorizes the uploaded outfit.
          </p>
        </Tooltip>
    </div>
  );
}

export default Selector;