import { assert } from "chai"
import { countBits, createPhoneNumber, descendingOrder } from "./functions/functionsvol1";


export function test() {
    describe("descendingOrder", function () {
        it("should return some sample numbers in descending order", function () {
            assert.strictEqual(descendingOrder(0), 0);
            assert.strictEqual(descendingOrder(1), 1);
            assert.strictEqual(descendingOrder(123456789), 987654321);
        });
    });

    describe('Tests', () => {
        it('Should pass sample tests', () => {
            assert.equal(createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]), "(123) 456-7890");
            assert.equal(createPhoneNumber([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]), "(111) 111-1111");
            assert.equal(createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]), "(123) 456-7890");
        });
    });

    // TODO Add your tests here
describe("Bit Counter", function() {
  it("test", function() {
    assert.equal(countBits(0), 0);
    assert.equal(countBits(4), 1);
    assert.equal(countBits(7), 3);
    assert.equal(countBits(9), 2);
    assert.equal(countBits(10), 2);
  });
});
}
