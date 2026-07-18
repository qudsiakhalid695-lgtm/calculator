        // let a = document.createElement('p');
        // a.innerHTML = 'Hello world';
        // document.body.appendChild(a);
        // let x = document.createElement('div');
        // x.innerHTML = 'I am a gurll';
        // document.body.appendChild(x);
        // document.body.append(x);
        // let aa = document.createElement('p');
        // aa.innerHTML = 'Yeah Alright!';
        // let box = document.querySelector('div');
        // box.append(aa); // it adds at the start
        // box.appendChild(aa);
        // box.prepend(aa); //it adds at the start 
        // box.before(aa);
        // let xx = document.createElement('p');
        // xx.innerHTML = 'HIIIII';
        // let ss = document.querySelector('#title');
        // ss.before(xx);
        // let r = document.querySelector('#demoo');
        // r.remove();
        // document.querySelector('button').remove();


        //it replaces the old element by creating new one.
        let new1 = document.createElement('h2');
        new1.innerHTML = 'HELLO WORLD!';
        let box = document.querySelector('div');
        let old = document.querySelector('p');
        box.replaceChild(new1,old);

        //Replacewith() 
        let cr = document.createElement('h3');
        cr.innerHTML = 'QUDSIA KHALID';
        let old1 = document.querySelector('h1');
        old1.replaceWith(cr);

        document.querySelector('#boxx').remove();
        document.querySelector('li').remove();
        
        //to remove all paragraphs:
        let pp = document.querySelectorAll('p');
        pp.forEach( function(item){
                item.remove();
        })