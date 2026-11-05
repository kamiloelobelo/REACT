
import Title from './Title';
import Description from './Description';
import Image from './Image';

function SimpleCard(props) {
  return (
    <div className="simple-card">
      <Image imageUrl={props.item.imageUrl} />
      <div className="card-content">
        <Title text={props.item.title} />
        <Description text={props.item.description} />
      </div>
    </div>
  );
}

export default SimpleCard;
