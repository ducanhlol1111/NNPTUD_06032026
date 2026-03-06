var express = require('express');
var router = express.Router();
let { data } = require('../utils/categories-data');
let slugify = require('slugify');
let { IncrementalId } = require('../utils/IncrementalIdHandler');

let { data: productsData } = require('../utils/data'); // Rename to avoid conflict with categories data

/* GET categories listing. */
router.get('/', function (req, res, next) {
    let nameQ = req.query.name ? req.query.name : '';
    let result = data.filter(function (e) {
        return (!e.isDeleted) &&
            e.name.toLowerCase().includes(nameQ.toLowerCase());
    });
    res.send(result);
});

router.get('/:id/products', function (req, res, next) {
    let category = data.find(function (e) {
        return (!e.isDeleted) && e.id == req.params.id;
    });

    if (category) {
        let result = productsData.filter(function (p) {
            return (!p.isDeleted) && p.category.id == req.params.id;
        });
        res.send(result);
    } else {
        res.status(404).send({
            message: "CATEGORY NOT FOUND"
        });
    }
});

router.get('/slug/:slug', function (req, res, next) {
    let slug = req.params.slug;
    let result = data.find(
        function (e) {
            return (!e.isDeleted) && e.slug == slug;
        }
    );
    if (result) {
        res.status(200).send(result);
    } else {
        res.status(404).send({
            message: "SLUG NOT FOUND"
        });
    }
});

router.get('/:id', function (req, res, next) {
    let result = data.find(
        function (e) {
            return (!e.isDeleted) && e.id == req.params.id;
        }
    );
    if (result) {
        res.status(200).send(result);
    } else {
        res.status(404).send({
            message: "ID NOT FOUND"
        });
    }
});

router.post('/', function (req, res, next) {
    let newObj = {
        id: IncrementalId(data),
        name: req.body.name,
        slug: req.body.slug ? req.body.slug : slugify(req.body.name, {
            replacement: '-', lower: true, locale: 'vi',
        }),
        image: req.body.image,
        creationAt: new Date(Date.now()),
        updatedAt: new Date(Date.now())
    };
    data.push(newObj);
    res.send(newObj);
});

router.put('/:id', function (req, res, next) {
    let result = data.find(
        function (e) {
            return e.id == req.params.id;
        }
    );
    if (result) {
        let body = req.body;
        let keys = Object.keys(body);
        for (const key of keys) {
            if (key === 'id') continue; // Prevent ID update
            // Allow adding new keys or updating existing ones
            result[key] = body[key];
        }
        result.updatedAt = new Date(Date.now());
        res.send(result);
    } else {
        res.status(404).send({
            message: "ID NOT FOUND"
        });
    }
});

router.delete('/:id', function (req, res, next) {
    let result = data.find(
        function (e) {
            return e.id == req.params.id;
        }
    );
    if (result) {
        result.isDeleted = true;
        res.send(result);
    } else {
        res.status(404).send({
            message: "ID NOT FOUND"
        });
    }
});

module.exports = router;
