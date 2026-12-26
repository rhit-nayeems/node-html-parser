const { parse } = require('@test/test-target');

describe('div inside b', function () {
	it('keeps a div inside an open b', function () {
		const html = '<b class="title">Total <div class="price">10</div> USD</b><p>next</p>';
		const root = parse(html);
		root.toString().should.eql(html);
		root.querySelector('.title').text.should.eql('Total 10 USD');
		root.querySelectorAll('b > .price').length.should.eql(1);
		root.querySelector('.price').closest('b').should.equal(root.querySelector('.title'));
	});

	it('still ends an unclosed b with its parent div', function () {
		const root = parse('<div><b>bold</div><span>after</span>');
		root.toString().should.eql('<div><b>bold</b></div><span>after</span>');
	});
});
