export const debounce = <T extends unknown[]>(
  func: (...args: T) => void, 
  delay = 1000
) => {
  let timeout: ReturnType<typeof setTimeout>;
  
  const debounced = (...args: T) => {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      func(...args)
    }, delay);
  };

  debounced.cancel = () => clearTimeout(timeout)

  return debounced
};