import { BiSolidEdit, BiSolidTrash } from "react-icons/bi";
import "./TodoList.scss";
const TodoList = () => {
  return (
    <div className="TodoList">
      <div className="Todo">
        <form action="">
          <input type="text" />
          <button >Add item</button>
        </form>
        <div className="items">
          <div className="item">
            <input type="checkbox" />
            <span>Lorem ipsum dolor sit.</span>
            <div className="icons">
              <BiSolidEdit className="edit" />
              <BiSolidTrash className="delete" />
            </div>
          </div> 
        </div>
      </div>
    </div>
  );
};

export default TodoList;
