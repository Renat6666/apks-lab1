'use strict';

const { add } = require('../src/mathops');
const { main } = require('../src/index');

describe('Arithmetic', () => {
  test('BasicAddition', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('AdditionWithNegative', () => {
    expect(add(-4, 1)).toBe(-3);
  });

  test('AdditionWithZero', () => {
    expect(add(0, 7)).toBe(7);
  });
});

describe('Hello', () => {
  test('PrintsHelloWorld', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    main();
    expect(spy).toHaveBeenCalledWith('Hello, World!');
    spy.mockRestore();
  });
});
