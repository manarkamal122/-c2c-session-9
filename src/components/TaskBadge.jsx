
// Static Component Version


// function TaskStatusBadge() {
//   return (
//     <span style={{ 
//       backgroundColor: 'green', 
//       color: 'white', 
//       padding: '5px 10px', 
//       borderRadius: '4px' 
//     }}>
//       Completed
//     </span>
//   );
// }

// export default TaskStatusBadge;




// Dynamic Component With Props Version



// function TaskStatusBadge({ status }) {
//   // Logic inside the component
//   const getColor = () => {
//     if (status === 'completed') return 'green'; // Green
//     if (status === 'in-progress') return '#ffc107'; // Yellow
//     return '#6c757d'; // Gray for pending
//   };

//   return (
//     <span style={{ 
//       backgroundColor: getColor(), 
//       color: 'white', 
//       padding: '5px 10px', 
//       borderRadius: '4px',
//       textTransform: 'capitalize'
//     }}>
//       {status}
//     </span>
//   );
// }

// export default TaskStatusBadge;