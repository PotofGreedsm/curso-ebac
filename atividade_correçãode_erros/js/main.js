$(document).ready(function () {

    // =====================================
    // SLICK CAROUSEL
    // =====================================

    $('#carousel-imagens').slick({

        autoplay: true,

        arrows: false

    });


    // =====================================
    // JQUERY MASK PLUGIN
    // =====================================

    // Máscara de telefone
    $('#telefone').mask('(00) 00000-0000', {

        placeholder: '(DDD) 12345-6789'

    });


    // Máscara de CPF
    $('#cpf').mask('000.000.000-00', {

        placeholder: '123.456.789-00'

    });


    // Máscara de CEP
    $('#cep').mask('00000-000', {

        placeholder: '00000-000'

    });


    // =====================================
    // JQUERY VALIDATION
    // =====================================

    $('#form').validate({

        rules: {

            nome: {
                required: true
            },

            email: {
                required: true,
                email: true
            },

            telefone: {
                required: true
            },

            cpf: {
                required: true
            },

            endereco: {
                required: true
            },

            cep: {
                required: true
            }

        },


        submitHandler: function (form) {

            alert("Sua requisição foi enviada para análise, parabéns pela aquisição!");

            form.reset();

        },


        invalidHandler: function (form, validator) {

            alert("Por favor, preencha os campos para prosseguir com a compra!");

        }

    });

});