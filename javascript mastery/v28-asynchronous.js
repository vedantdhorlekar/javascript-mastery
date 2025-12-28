//asynchronous = line by line code nhi chlat

// In JavaScript, asynchronous refers to a programming approach that allows tasks to run
//  independently without blocking the main program's execution. This is crucial for handling 
//  operations that might take an unpredictable amount of time (e.g., fetching data over a network,
//   reading files, or timers), ensuring the application remains responsive to user interactions. 
// By default, JavaScript is synchronous and single-threaded, meaning code is executed sequentially,
//  one line at a time, and the next line cannot run until the previous one is finished. 
//  Asynchronous programming works around this limitation by offloading time-consuming tasks to 
//  the browser's or Node.js's environment (Web APIs or the libuv thread pool) and handling the 
//  results once they are ready. 