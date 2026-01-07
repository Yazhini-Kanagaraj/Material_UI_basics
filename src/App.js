
import './App.css';
import LabelBottomNavigation from './Label';
import BasicButtons from './UI/BasicButtons';
import ColorButtons from './UI/BasicButtons2';
import CheckboxLabels from './UI/Checkbox';
import BasicSwitches from './UI/Switch';
import ImageAvatars from './UI/Avatar';
import BasicMenu from './UI/Menu';
import ButtonAppBar from './UI/ButtonAppBar';
import DataTable from './UI/DataTable';

function App() {
  return (
    <container>
    <BasicButtons/>
    <ColorButtons/>
    <CheckboxLabels/>
    <BasicSwitches/>
    <ImageAvatars/>
    <BasicMenu/>
    <ButtonAppBar/>
    <DataTable/>
    <LabelBottomNavigation/>
    </container> 
  );
}

export default App;
